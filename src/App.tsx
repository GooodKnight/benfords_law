import { useState } from 'react'
import './App.css'
//import assert from "assert";
//import { parse } from "csv-parse";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import Papa from 'papaparse'

const testingData = [
  {
    name: 1,
    test1: 50,
    test2: 30.1
  },
  {
    name: 2,
    test1: 50,
    test2: 17.6
  },
  {
    name: 3,
    test1: 50,
    test2: 12.5
  },
  {
    name: 4,
    test1: 50,
    test2: 9.7
  },
  {
    name: 5,
    test1: 50,
    test2: 7.9
  },
  {
    name: 6,
    test1: 50,
    test2: 6.7
  },
  {
    name: 7,
    test1: 50,
    test2: 5.8
  },
  {
    name: 8,
    test1: 50,
    test2: 5.1
  },
  {
    name: 9,
    test1: 50,
    test2: 4.6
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
        <Area dataKey="test1" type="monotone" stroke="#ffffff" fill="#b4b1b1"/* stackId="1"*//>
        <Area dataKey="test2" type="monotone"  stroke="#ffffff" fill="#3474bd"/* stackId="1"*//>
      </AreaChart>
    </ResponsiveContainer>
    
  )
}

function App() {

  const [data, setData] = useState([]);
  const [columnArray, setColumn] = useState([]);
  const [values, setValues] =useState([]);

  const handleFile = (event: any) => {
    Papa.parse(event.target.files[0], {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: function(result: any) {
        const columnArray: any[] = [];
        const valuesArray: any = [];

        result.data.map((d: any)=> {
          columnArray.push(Object.keys(d));
          valuesArray.push(Object.values(d));
        })

        setData(result.data);
        setColumn(columnArray[0]);
        setValues(valuesArray);
      }
    })
  }
  return (
    <>
      <section id="center">
        <div>
          <h1>Brendford's law</h1>
        </div>
        <input type="file" name="file" accept=".csv" onChange={handleFile}></input>
        <div id="chartDiv">
          {AreaChartComponent()}
        </div>

      </section>
      
      <table style={{borderCollapse: "collapse", border: "1px solid black", margin: "5px auto"}}>
        <thead>
          <tr>
            {columnArray.map((col, i)=> (
              <th key={i}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {values.map((v: any, i)=> (
            <tr key={i}>
              {v.map((value: any, i: any) => (
                <td key={i}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
