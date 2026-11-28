import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import '../../css/vibe/OneRMCalculator.css'; // Corrected path for CSS

export default function OneRMCalculator() {
    const [weight, setWeight] = useState('');
    const [reps, setReps] = useState('');
    const [oneRM, setOneRM] = useState(null);

    const calculateOneRM = () => {
        const w = parseFloat(weight);
        const r = parseInt(reps);

        if (isNaN(w) || isNaN(r) || w <= 0 || r <= 0) {
            setOneRM('유효한 무게와 반복 횟수를 입력해주세요.');
            return;
        }

        // Using Brzycki Formula: Weight * (36 / (37 - Reps))
        // This formula is generally good for 1-10 reps.
        if (r > 10) {
            setOneRM('정확도를 위해 10회 이하의 반복 횟수를 입력해주세요.');
            return;
        }

        const calculated1RM = w * (36 / (37 - r));
        setOneRM(calculated1RM.toFixed(2)); // Round to 2 decimal places
    };

    return (
        <Card className="one-rm-calculator-card">
            <Card.Header className="text-center">1RM 계산기</Card.Header>
            <Card.Body>
                <Form>
                    <Form.Group className="mb-3" controlId="formWeight">
                        <Form.Label>들어올린 무게 (kg)</Form.Label>
                        <Form.Control
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="예: 100"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formReps">
                        <Form.Label>반복 횟수 (회)</Form.Label>
                        <Form.Control
                            type="number"
                            value={reps}
                            onChange={(e) => setReps(e.target.value)}
                            placeholder="예: 5"
                        />
                    </Form.Group>

                    <Button variant="primary" onClick={calculateOneRM} className="w-100">
                        1RM 계산
                    </Button>
                </Form>

                {oneRM !== null && (
                    <div className="mt-3 text-center">
                        <h4>예상 1RM: <span className="text-primary">{oneRM}</span> kg</h4>
                        <small className="text-muted">* Brzycki 공식을 사용했습니다.</small>
                    </div>
                )}
            </Card.Body>
        </Card>
    );
}
