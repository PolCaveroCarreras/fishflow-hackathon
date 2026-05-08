export default function Architecture() {
  return (
    <>
      <h2>🏗️ Architecture</h2>
      <div className="mermaid-box">{`┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│  Underwater  │───▶│  Jetson Nano │───▶│  API Gateway│
│   Camera     │    │  (ONNX RT)   │    │  + Lambda   │
└─────────────┘    └──────────────┘    └──────┬──────┘
                                              │
                   ┌──────────────┐    ┌──────▼──────┐
                   │  React       │◀───│  DynamoDB   │
                   │  Dashboard   │    │  (species   │
                   │              │    │   counts)   │
                   └──────────────┘    └─────────────┘`}</div>
    </>
  )
}
