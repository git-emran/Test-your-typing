'use client'

import RestartButton from "@/components/RestartButton"
import { faker } from "@faker-js/faker"


const words = faker.word.words(20)
function App() {
  return (
    <div>
      <CountDownTimer timeLeft={30} />
      <GeneratedWords words={words} />
      <RestartButton className="cursor-pointer mx-auto text-slate-500 mt-10" onRestart={() => null} />
    </div>
  )
}

const GeneratedWords = ({ words }: { words: string }) => {
  return <div className="mx-20 text-4xl text-slate-500">{words}</div>
}

const CountDownTimer = ({ timeLeft }: { timeLeft: number }) => {


  return <div className="text-yellow-400 text-lg leading-tight text-left px-20 py-10">Time: {timeLeft}</div>

}

export default App
