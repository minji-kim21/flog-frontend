import React, { useState, useEffect, useRef } from 'react'
// import 제거: Bootstrap 컴포넌트 대신 className 사용
import VideoStream from './VideoStream'
import CommonGoalHeader from '../../goal/commons/components/CommonGoalHeader'
import BottomNavigation from '../../../commons/components/BottomNavigation'
import "../../goal/commons/css/CommonGoalHeader.css";
import { useNavigate } from 'react-router-dom';

const AutoJoinRoom = () => {
  const [janus, setJanus] = useState(null)
  const [janusHandle, setJanusHandle] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  const [isJoined, setIsJoined] = useState(false)
  const [room] = useState(12345) // 고정 방번호
  const [username] = useState(`User_${Math.floor(Math.random() * 1000)}`) // 랜덤 사용자명
  const [localStream, setLocalStream] = useState(null)
  const [remoteStreams, setRemoteStreams] = useState([])
  const [error, setError] = useState('')
  const [status, setStatus] = useState('초기화 중...')
  const navigate = useNavigate();


  const localVideoRef = useRef(null)

  // Janus 초기화
  const initJanus = () => {
    if (!window.Janus) {
      setError('Janus 라이브러리가 로드되지 않았습니다.')
      return
    }

    setStatus('Janus 서버에 연결 중...')

    window.Janus.init({
      debug: "all",
      callback: function () {
        const janusInstance = new window.Janus({
          server: "https://janus.jsflux.co.kr/janus",
          success: function () {
            console.log('✅ Janus 연결 성공')
            setJanus(janusInstance)
            setIsConnected(true)
            setStatus('VideoRoom 플러그인 연결 중...')
          },
          error: function (error) {
            console.error('❌ Janus 연결 실패:', error)
            setError('Janus 서버에 연결할 수 없습니다.')
            setStatus('연결 실패')
          },
          destroyed: function () {
            console.log('Janus 연결 종료')
            setIsConnected(false)
            setStatus('연결 종료됨')
          }
        })
      }
    })
  }

  // 비디오룸 플러그인 연결 및 자동 참여
  const attachToVideoRoomAndJoin = () => {
    if (!janus) return

    let currentPluginHandle = null

    janus.attach({
      plugin: "janus.plugin.videoroom",
      success: function (pluginHandle) {
        console.log('✅ VideoRoom 플러그인 연결 성공')
        currentPluginHandle = pluginHandle
        setJanusHandle(pluginHandle)

        // 즉시 방 생성/참여 시작
        setStatus('방 생성/참여 중...')
        setIsJoining(true)
        createAndJoinRoom(pluginHandle)
      },
      error: function (error) {
        console.error('❌ VideoRoom 플러그인 연결 실패:', error)
        setError('VideoRoom 플러그인에 연결할 수 없습니다.')
        setStatus('플러그인 연결 실패')
      },
      onmessage: function (msg, jsep) {
        console.log('=== VideoRoom 메시지 수신 ===', msg)

        const event = msg["videoroom"]
        if (event) {
          if (event === "joined") {
            console.log('✅ 방에 성공적으로 참여!')
            setIsJoined(true)
            setIsJoining(false)
            setStatus(`방 #${room}에 ${username}으로 참여 완료`)

            // 로컬 스트림 시작
            publishOwnFeed(currentPluginHandle)

            // 기존 참여자들 구독
            if (msg["publishers"]) {
              console.log('기존 참여자들:', msg["publishers"])
              msg["publishers"].forEach(publisher => {
                subscribeToFeed(publisher)
              })
            }
          } else if (event === "event") {
            if (msg["publishers"]) {
              console.log('새 참여자 발견:', msg["publishers"])
              msg["publishers"].forEach(publisher => {
                subscribeToFeed(publisher)
              })
            } else if (msg["leaving"]) {
              const leaving = msg["leaving"]
              console.log('참여자 퇴장:', leaving)
              setRemoteStreams(prev => prev.filter(stream => stream.id !== leaving))
            } else if (msg["unpublished"]) {
              const unpublished = msg["unpublished"]
              console.log('스트림 중단:', unpublished)
              if (unpublished !== 'ok') {
                setRemoteStreams(prev => prev.filter(stream => stream.id !== unpublished))
              }
            }
          }
        }

        if (jsep) {
          currentPluginHandle.handleRemoteJsep({ jsep: jsep })
        }
      },
      onlocalstream: function (stream) {
        console.log('로컬 스트림 수신:', stream)
        setLocalStream(stream)

        if (stream.getVideoTracks().length > 0) {
          setTimeout(() => {
            if (localVideoRef.current) {
              localVideoRef.current.srcObject = stream
              localVideoRef.current.play().catch(e => {
                console.error('로컬 비디오 재생 실패:', e)
                window.Janus.attachMediaStream(localVideoRef.current, stream)
              })
            }
          }, 100)
        }
      }
    })
  }

  // 방 생성 및 참여
  const createAndJoinRoom = (handle) => {
    // 먼저 방 생성 시도
    const createRoom = {
      request: "create",
      room: room,
      permanent: false,
      record: false,
      publishers: 6,
      bitrate: 128000,
      description: "Auto Join Room 12345"
    }

    handle.send({
      message: createRoom,
      success: function (result) {
        console.log("방 생성 결과:", result)
        joinRoom(handle)
      },
      error: function (error) {
        console.log("방 생성 실패 (이미 존재할 수 있음):", error)
        joinRoom(handle)
      }
    })
  }

  // 방 참여
  const joinRoom = (handle) => {
    const register = {
      request: "join",
      room: room,
      ptype: "publisher",
      display: username
    }

    handle.send({ message: register })
  }

  // 로컬 스트림 발행
  const publishOwnFeed = (handle) => {
    console.log('로컬 스트림 발행 시작...')

    // 미디어 장치 확인 후 권한 요청
    navigator.mediaDevices.enumerateDevices().then(devices => {
      const hasVideoInput = devices.some(device => device.kind === 'videoinput');
      const hasAudioInput = devices.some(device => device.kind === 'audioinput');

      // 둘 다 없으면 발행은 건너뛰고, 구독만 가능하게
      if (!hasVideoInput && !hasAudioInput) {
        setError('카메라와 마이크가 없어 발행은 불가하지만, 다른 사람 화면은 볼 수 있습니다.');
        return Promise.reject('no-media');
      }

      let constraints = {};
      if (hasVideoInput) {
        constraints.video = {
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 15 }
        };
      }
      if (hasAudioInput) {
        constraints.audio = {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        };
      }

      return navigator.mediaDevices.getUserMedia(constraints);
    }).then(function (stream) {
      const hasVideo = stream.getVideoTracks().length > 0
      const hasAudio = stream.getAudioTracks().length > 0

      console.log(`스트림 획득 성공: 비디오=${hasVideo}, 오디오=${hasAudio}`)

      handle.createOffer({
        media: {
          audioRecv: false,
          videoRecv: false,
          audioSend: hasAudio,
          videoSend: hasVideo
        },
        stream: stream,
        success: function (jsep) {
          console.log("Publisher SDP 생성 성공!")
          const publish = {
            request: "configure",
            audio: hasAudio,
            video: hasVideo
          }

          handle.send({
            message: publish,
            jsep: jsep,
            success: function (result) {
              console.log('스트림 발행 성공!')
            },
            error: function (error) {
              console.error('스트림 발행 실패:', error)
            }
          })
        },
        error: function (error) {
          console.error('WebRTC 오퍼 생성 실패:', error)
          setError('미디어 스트림 설정 실패: ' + error.message)
        }
      })
    }).catch(function (error) {
      console.error('미디어 스트림 획득 실패:', error)
      if (error.name === 'NotAllowedError') {
        setError('카메라와 마이크 권한이 필요합니다. 브라우저에서 권한을 허용해주세요.')
      } else {
        setError('미디어 장치 오류: ' + error.message)
      }
    })
  }

  // 원격 스트림 구독
  const subscribeToFeed = (publisher) => {
    if (!janus) return

    console.log('원격 스트림 구독:', publisher)

    let subscribePluginHandle = null

    janus.attach({
      plugin: "janus.plugin.videoroom",
      success: function (pluginHandle) {
        console.log('구독용 플러그인 핸들 생성 성공:', pluginHandle.getId())
        subscribePluginHandle = pluginHandle

        const subscribe = {
          request: "join",
          room: room,
          ptype: "subscriber",
          feed: publisher.id
        }

        pluginHandle.send({ message: subscribe })
      },
      onmessage: function (msg, jsep) {
        console.log('구독자 메시지 수신:', msg, jsep)

        if (jsep && subscribePluginHandle) {
          subscribePluginHandle.createAnswer({
            jsep: jsep,
            media: { audioSend: false, videoSend: false },
            success: function (jsep) {
              const body = { request: "start", room: room }
              subscribePluginHandle.send({ message: body, jsep: jsep })
            },
            error: function (error) {
              console.error('구독자 응답 생성 실패:', error)
            }
          })
        }
      },
      onremotestream: function (stream) {
        console.log('원격 스트림 수신:', stream, 'from:', publisher.id)

        setRemoteStreams(prev => {
          const existingIndex = prev.findIndex(s => s.id === publisher.id)
          const newStream = {
            id: publisher.id,
            display: publisher.display,
            stream: stream
          }

          if (existingIndex >= 0) {
            const updated = [...prev]
            updated[existingIndex] = newStream
            return updated
          } else {
            return [...prev, newStream]
          }
        })
      }
    })
  }

  // 컴포넌트 마운트 시 자동 시작
  useEffect(() => {
    // HTTPS 확인
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
      setError('HTTPS 연결이 필요합니다.')
      return
    }

    // WebRTC 지원 확인
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('이 브라우저는 WebRTC를 지원하지 않습니다.')
      return
    }

    // 자동으로 Janus 초기화 시작
    initJanus()

    return () => {
      if (janus) {
        janus.destroy()
      }
    }
  }, [])

  // Janus 연결 후 자동으로 VideoRoom 연결
  useEffect(() => {
    if (isConnected && janus && !isJoining && !isJoined) {
      attachToVideoRoomAndJoin()
    }
  }, [isConnected, janus, isJoining, isJoined])

  return (

    <>
      <div className="container px-0">
        <div className="common-goal-detailPhoto-wrapper">
            <div className="common-goal-detailPhoto-header">
                <button
                    type="button"
                    className="common-goal-detailPhoto-back-btn"
                    onClick={() => navigate('/')}
                >
                    <i className="fa-solid fa-chevron-left text-small me-2" style={{ color: '#484848' }}></i>
                </button>
                <span className="common-goal-offcanvas-title text-small">화상채팅</span>
            </div>
        </div>
      </div>
      <div className="container">
        <BottomNavigation />
      </div>
      <div className="auto-join-room-container" style={{
        minHeight: '100vh',
        background: '#f8f9fa',
        padding: '20px 0'
      }}>

        <div className="container-fluid">
          {/* 헤더 */}
          <div className="page-header mb-4">
            <h1 style={{
              color: '#333',
              fontWeight: 'normal',
              fontSize: '1.5rem'
            }}>
              자동 참여 화상회의 (방 #12345)
            </h1>
            <div className="d-flex gap-2 align-items-center">
              <span className="badge bg-light text-dark border">방 번호: {room}</span>
              <span className="badge bg-light text-dark border">사용자: {username}</span>
              {isJoined && (
                <span className="badge bg-light text-dark border">참여 완료</span>
              )}
            </div>
          </div>

          {/* 상태 표시 */}
          <div className="status-section mb-4">
            {isJoining && (
              <div className="alert alert-light d-flex align-items-center border" style={{ borderRadius: '4px' }}>
                <div className="spinner-border spinner-border-sm me-2" style={{ color: '#666' }} />
                <div>
                  <strong>{status}</strong>
                  <div className="small text-muted">잠시만 기다려주세요...</div>
                </div>
              </div>
            )}
            {error && (
              <div className="alert alert-light border" style={{ borderRadius: '4px', borderColor: '#dc3545' }}>
                <strong>오류:</strong> {error}
              </div>
            )}
            {isJoined && !error && (
              <div className="alert alert-light border" style={{ borderRadius: '4px', borderColor: '#28a745' }}>
                <strong>성공:</strong> 방 #{room}에 자동으로 참여했습니다!
              </div>
            )}
          </div>

          {/* 비디오 그리드 */}
          {isJoined && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '15px',
              padding: '20px 0'
            }}>
              {/* 로컬 비디오 */}
              <div style={{
                background: 'white',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                overflow: 'hidden',
                height: '300px'
              }}>
                <div style={{
                  background: '#f8f9fa',
                  padding: '10px 12px',
                  borderBottom: '1px solid #dee2e6',
                  fontSize: '14px'
                }}>
                  <div className="d-flex align-items-center justify-content-between">
                    <span>
                      {localStream && localStream.getVideoTracks().length > 0 ? '내 화면' : '내 음성'}
                    </span>
                    <span className="badge bg-light text-dark border" style={{ fontSize: '11px' }}>{username}</span>
                  </div>
                </div>
                <div style={{
                  height: 'calc(100% - 50px)',
                  position: 'relative'
                }}>
                  {localStream && localStream.getVideoTracks().length > 0 ? (
                    <video
                      ref={localVideoRef}
                      autoPlay
                      muted
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f8f9fa',
                      color: '#6c757d',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '24px', marginBottom: '8px' }}>♪</div>
                      <div>음성 전용</div>
                    </div>
                  )}
                </div>
              </div>

              {/* 원격 참여자들 */}
              {remoteStreams.map((stream, index) => (
                <div key={stream.id} style={{
                  background: 'white',
                  border: '1px solid #dee2e6',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  height: '300px'
                }}>
                  <div style={{
                    background: '#f8f9fa',
                    padding: '10px 12px',
                    borderBottom: '1px solid #dee2e6',
                    fontSize: '14px'
                  }}>
                    <div className="d-flex align-items-center justify-content-between">
                      <span>{stream.display || `참여자 #${index + 1}`}</span>
                      <span className="badge bg-light text-dark border" style={{ fontSize: '11px' }}>ID: {stream.id}</span>
                    </div>
                  </div>
                  <div style={{
                    height: 'calc(100% - 50px)',
                    position: 'relative'
                  }}>
                    <VideoStream
                      stream={stream.stream}
                      display={stream.display}
                      className="video-element"
                    />
                  </div>
                </div>
              ))}

              {/* 대기 메시지 */}
              {remoteStreams.length === 0 && (
                <div style={{
                  background: 'white',
                  border: '1px solid #dee2e6',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  height: '300px'
                }}>
                  <div style={{
                    background: '#f8f9fa',
                    padding: '10px 12px',
                    borderBottom: '1px solid #dee2e6',
                    fontSize: '14px'
                  }}>
                    <span>대기 중</span>
                  </div>
                  <div style={{
                    height: 'calc(100% - 50px)',
                    position: 'relative'
                  }}>
                    <div style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f8f9fa',
                      color: '#6c757d',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '24px', marginBottom: '8px' }}>···</div>
                      <div>다른 참여자를 기다리는 중...</div>
                      <small className="text-muted mt-2">
                        다른 사람도 이 페이지에 접속하면 자동으로 연결됩니다
                      </small>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 로딩 상태 */}
          {!isJoined && !error && (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: '#666' }} />
              <div className="mt-3">
                <h4 style={{ fontWeight: 'normal', fontSize: '1.2rem' }}>{status}</h4>
                <p className="text-muted">자동으로 방 #{room}에 참여하고 있습니다...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default AutoJoinRoom
