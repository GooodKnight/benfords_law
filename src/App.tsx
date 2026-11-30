//import { useState } from 'react'
import './App.css'
/*import assert from "assert";
import { parse } from "csv-parse";*/
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

const testingData = [
  {
    name: 'jan',
    test1: 4000,
    test2: 2400
  },
  {
    name: 'feb',
    test1: 3000,
    test2: 2210
  },
  {
    name: 'mar',
    test1: 2000,
    test2: 2300
  },
  {
    name: 'apr',
    test1: 2780,
    test2: 2400
  },
  {
    name: 'may',
    test1: 1890,
    test2: 1000
  },
  {
    name: 'jun',
    test1: 2390,
    test2: 2500
  },
]

const AreaChartComponent = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart width={500} height={400} data={testingData}>
        <YAxis/>
        <XAxis dataKey="name"/>
        <CartesianGrid />

        <Tooltip/>
        <Legend/>
        <Area dataKey="test1" type="monotone" stroke="#251f1f" fill="#b4b1b1"/* stackId="1"*//>
        <Area dataKey="test2" type="monotone"  stroke="#0c0a0a" fill="#3474bd"/* stackId="1"*//>
      </AreaChart>
    </ResponsiveContainer>
    
  )
}

function App() {

  return (
    <>
      <section id="center">
        <div>
          <h1>Brendford's law</h1>
        </div>
        <textarea name="csvArea" id="csvArea"></textarea>
        <div id="chartDiv">
          {AreaChartComponent()}
        </div>

      </section>
      
      
    </>
  )
}

export default App
