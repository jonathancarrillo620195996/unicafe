import { useState } from 'react'

const Button = ({ handleCLick, text }) => (
  <button onClick={handleCLick}>{text}</button>
)

const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad, total, average, positive }) => {
  if (total === 0) {
    return (
      <div>
        <h2>statistics</h2>
        <p>No feedback given</p>
      </div>
    )
  }

  return (
    <div>
      <h2>statistics</h2>
      <table>
        <tbody>
          <StatisticLine text="good" value={good} />
          <StatisticLine text="neutral" value={neutral} />
          <StatisticLine text="bad" value={bad} />
          <StatisticLine text="total" value={total} />
          <StatisticLine text="average" value={average} />
          <StatisticLine text="positive" value={`${positive} %`} />
        </tbody>
      </table>
    </div>
  )
}

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)
  const [positive, setPositive] = useState(0)

  const handleGood = () => {
    const good2 = good + 1
    const total2 = good2 + neutral + bad
    setGood(good2)
    setTotal(total2)
    setAverage((good2 - bad) / total2)
    setPositive((good2 / total2) * 100)
  }

  const handleBad = () => {
    const bad2 = bad + 1
    const total2 = good + neutral + bad2
    setBad(bad2)
    setTotal(total2)
    setAverage((good - bad2) / total2)
    setPositive((good / total2) * 100)
  }

  const handleNeutral = () => {
    const neutral2 = neutral + 1
    const total2 = good + neutral2 + bad
    setNeutral(neutral2)
    setTotal(total2)
    setAverage((good - bad) / total2)
    setPositive((good / total2) * 100)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button handleCLick={handleGood} text="good" />
      <Button handleCLick={handleNeutral} text="neutral" />
      <Button handleCLick={handleBad} text="bad" />

      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        total={total}
        average={average}
        positive={positive}
      />
    </div>
  )
}

export default App
