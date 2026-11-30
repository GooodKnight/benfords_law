import { useState, useEffect } from 'react'
import './App.css'
//import assert from "assert";
//import { parse } from "csv-parse";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import Papa from 'papaparse'

// parsing: https://www.youtube.com/watch?v=eUz8ZDsQfP8
// chart: https://www.youtube.com/watch?v=Fu_YFp-9xoQ

function App() {
  //const [data, setData] = useState([]);
  //const [columnArray, setColumn] = useState([]);
  const [values, setValues] = useState([]);
  const [probabilityArray, setProbabilityArray] = useState([]);

  const benford = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];

  const chartData = [
    {
      Numbers: 1,
      CSV: probabilityArray[0],
      Benford: benford[0]
    },
    {
      Numbers: 2,
      CSV: probabilityArray[1],
      Benford: benford[1]
    },
    {
      Numbers: 3,
      CSV: probabilityArray[2],
      Benford: benford[2]
    },
    {
      Numbers: 4,
      CSV: probabilityArray[3],
      Benford: benford[3]
    },
    {
      Numbers: 5,
      CSV: probabilityArray[4],
      Benford: benford[4]
    },
    {
      Numbers: 6,
      CSV: probabilityArray[5],
      Benford: benford[5]
    },
    {
      Numbers: 7,
      CSV: probabilityArray[6],
      Benford: benford[6]
    },
    {
      Numbers: 8,
      CSV: probabilityArray[7],
      Benford: benford[7]
    },
    {
      Numbers: 9,
      CSV: probabilityArray[8],
      Benford: benford[8]
    },
  ]


  const AreaChartComponent = () => {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart width={500} height={400} data={chartData}>
          <YAxis/>
          <XAxis dataKey="Numbers"/>
          <CartesianGrid />

          <Tooltip/>
          <Legend/>
          <Area dataKey="CSV" type="monotone" stroke="#6288da" fill="#3752ce"/>
          <Area dataKey="Benford" type="monotone"  stroke="#868686" fill="#818181"/>
        </AreaChart>
      </ResponsiveContainer>
      
    )
  }

  const handleFile = (event: any) => {
    if (event === null) return;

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

        //setData(result.data);
        //setColumn(columnArray[0]);
        setValues(valuesArray);
      }
    })
  }

  function numberProbability() {
    const numbersCount: any = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    let totalCount = 0;

    values.map((v: any[]) => (
      v.forEach((el: any) => {
        if (Number.isInteger(el) && el !== 0) {
          const check = String(Math.abs(el)).match(/[1-9]/);
          if (check) {
            const firstDigit = Number(check[0]);
            numbersCount[firstDigit-1]++;
            totalCount++;
          }
          
        }
      })
    ))

    const numbersPercentage = numbersCount.map((num: Number) => (
      Number(num) / totalCount * 100
    ))
    return numbersPercentage;
  }

  useEffect(() => {
    setProbabilityArray(numberProbability());
  }, [values])
  

  return (
    <>
      <section id="center">
        <div>
          <h1>Bendford's law</h1>
        </div>
        <input type="file" name="file" accept=".csv" onChange={handleFile}></input>
        <div id="chartDiv">
          {AreaChartComponent()}
        </div>

      </section>
      {/* --Testing table--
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
      </table>*/}
    </>
  )
}

export default App
