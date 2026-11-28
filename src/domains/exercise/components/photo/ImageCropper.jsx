import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import { Container, ZoomBox, ZoomInput, ZoomLabel } from "../../utils/styled-components";

export default function ImageCropper({croppedImage, setCroppedAreaPixels, width = '4', height = '4', cropShape = 'none'}){
    const [crop, setCrop] = useState({x: 0, y: 0});
    const [zoom, setZoom] = useState(1);

    const onCropComplete = useCallback((_, croppedAreaPixel) => {
        setCroppedAreaPixels(croppedAreaPixel);
    }, [setCroppedAreaPixels])

    return(
        <Container>
            <Cropper image={croppedImage} crop={crop} zoom={zoom} aspect={width / height}
            onCropChange={setCrop} onCropComplete={onCropComplete} onZoomChange={setZoom} cropShape={cropShape} />

            <ZoomBox>
                <ZoomLabel>Zoom</ZoomLabel>
                <ZoomInput type="range" min={1} max={3} step={0.1} value={zoom} onChange={(e) => setZoom(e.target.value)}/>
            </ZoomBox>
        </Container>

    )
}