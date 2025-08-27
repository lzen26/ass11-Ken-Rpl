'use client'
import { Row, Col, Card } from "antd";

export default function GridQuiz() {
  return (
    <div style={{ padding: "20px" }}>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <Card>Column 1</Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>Column 2</Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>Column 3</Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>Column 4</Card>
        </Col>
      </Row>
    </div>
  );
}
