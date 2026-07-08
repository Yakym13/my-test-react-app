import { ButtonNumb } from "./ButtonNumb";
import { ButtonTopOperation } from "./ButtonTopOperation";
import { ButtonMathOperation } from "./ButtonMathOperation";
import { useState } from "react";
// import { evaluate } from 'mathjs';

const calculate = (tokens) => {
    debugger;
    const stack = [Number(tokens[0])];

    // Спочатку обробляємо * та /
    for (let i = 1; i < tokens.length; i += 2) {
      const operator = tokens[i];
      const value = Number(tokens[i + 1]);

      if (operator === '*') {
        stack[stack.length - 1] *= value;
      } else if (operator === '/') {
        stack[stack.length - 1] /= value;
      } else {
        stack.push(operator);
        stack.push(value);
      }
    }

    // Потім обробляємо + та -
    let result = stack[0];

      for (let i = 1; i < stack.length; i += 2) {
      const operator = stack[i];
      const value = stack[i + 1];

      if (operator === '+') {
        result += value;
      } else if (operator === '-') {
        result -= value;
      }
    }

    return result;
  }

const buttonTopTextValue = ['<X', 'AC', '%'];
const buttonTextValue = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '+/-', '0', ','];
const buttonMathTextValue = ['/', '*', '-', '+', '='];
const btnTextString = '0123456789.,+/-*';

const Button = () => {
  // const result1 = evaluate('20-15+5*5');

  const [result, setResult] = useState(false);
  const [displayValue, setDisplayValue] = useState('0');
  const [evaluatedExpression, setEvaluatedExpression] = useState<string[]>([]);
  const [number, setNumber] = useState('0'); // для збереження першого введеного числа перед вибором математичної операції, щоб не втрачати його при введенні другого числа після вибору математичної операції
  const [initialEnteredNumber, setInitialEnteredNumber] = useState(0); //для збереження першого введеного числа перед вибором математичної операції
  const [nextEnteredNumber, setNextEnteredNumber] = useState(0); //для збереження другого введеного числа після вибору математичної операції

  const [getMathOperation, setGetMathOperation] = useState(false);
  const [mathOperation, setMathOperation] = useState('');
  const [resultDisplayValue, setResultDisplayValue] = useState(0);
  const [historyDisplayValue, setHistoryDisplayValue] = useState('');

  const handleButtonClick = (value: string) => {
    console.log('btnClick==>', value);
    if (value === '0' && +displayValue === 0) {
      return;
    }

    if (evaluatedExpression.length < 1) {
      console.log('evaluatedExpression==>', evaluatedExpression);
      setEvaluatedExpression([value]);
      console.log('evaluatedExpression2222222222222==>', evaluatedExpression);
      setDisplayValue(value);
      setNumber(value);
    }
    if (evaluatedExpression.length === 1) {
      setEvaluatedExpression((prev: any): any => {
        console.log('btnClick1111111==>numb=>', prev);
        return [`${prev[prev.length - 1]}${value}`]}
      );
      setDisplayValue((prev: string): string => {
        console.log('btnClick22222222222==>numb=>', prev);
        return prev === '0' ? value : prev + value;
      });
      setNumber((prev: string): string => {
        console.log('btnClick22222222222==>numb=>', prev);
        return prev === '0' ? value : prev + value;
      });
      // arr[arr.length - 1] += '!!!';
    }
    if (evaluatedExpression.length > 1) {
      // setEvaluatedExpression((prev: any): any => {
      //   console.log('btnClick1111111==>numb=>', prev);
      //   // return [`${prev[prev.length - 1]}${value}`]}
      //   return [...prev.slice(0, prev.length), `${prev[prev.length - 1]}${value}`]
      //  }
      // );
      setDisplayValue((prev: string): string => {
        console.log('btnClick22222222222==>numb=>', prev);
        return prev === '0' ? value : prev + value;
      });
      setNumber((prev: string): string => {
        console.log('btnClick22222222222==>numb=>', prev);
        return prev === '0' ? value : prev + value;
      });
      setMathOperation('');
      setGetMathOperation(false);
    }
  };

  const handleMathOperation = (value: string) => {
    console.log('btnClick==>', value);
    console.log('mathOperation==>', mathOperation);
    if ('+-/*'.includes(evaluatedExpression[evaluatedExpression.length - 1]) && number === '0') {
      setEvaluatedExpression((prev: any): any => {
        console.log('btnClick1111111==>numb=>', prev);
        return [...prev.slice(0, prev.length - 1), value]
      });
      setMathOperation(value);
      setDisplayValue(prev => prev.slice(0, prev.length - 1) + value);
      return;
    }

    if ((value === '+' || value === '-' || value === '*' || value === '/') && !getMathOperation && evaluatedExpression.length <= 1) {
      console.log(10101010101101);
      setGetMathOperation(true);
      setMathOperation(value);
      setNumber('0');

      setEvaluatedExpression((prev: any): any => {
        console.log('btnClick1111111==>numb=>', prev);
        return [...prev, value]}
      );
    }
    if ((value === '+' || value === '-' || value === '*' || value === '/') && !getMathOperation && evaluatedExpression.length > 1) {
      console.log(202020220202020);
      setGetMathOperation(true);
      setMathOperation(value);
      setNumber('0');

      setEvaluatedExpression((prev: any): any => {
        console.log('btnClick1111111==>numb=>', prev);
        return [...prev, number,value]}
      );
    }
    if ((value === '+' || value === '-' || value === '*' || value === '/') && getMathOperation && mathOperation && number) {
      // setNextEnteredNumber(+displayValue);
      console.log(30303030303030);
      setEvaluatedExpression((prev: any): any => [...prev, number, value]);
      setMathOperation(value);
    }

    if (btnTextString.includes(value)) {
      setDisplayValue((prev: string): string => {
        console.log('btnClick==>prev=>', prev);
        return prev === '0' ? value : prev + value;
      });
    }
    if ((value === '+' || value === '-' || value === '*' || value === '/') && getMathOperation && resultDisplayValue === 0) {
      setResultDisplayValue(() => {
        switch (mathOperation) {
          case '+':
            return initialEnteredNumber + +number;
          case '-':
            return initialEnteredNumber - +number;
          case '*':
            return initialEnteredNumber * +number;
          case '/':
            return initialEnteredNumber / +number;
          default:
            return 0;
        }
      });
      setNumber('0');
    }
    if ((value === '+' || value === '-' || value === '*' || value === '/') && getMathOperation && resultDisplayValue !== 0) {
      setResultDisplayValue(() => {
        switch (mathOperation) {
          case '+':
            return resultDisplayValue + +number;
          case '-':
            return resultDisplayValue - +number;
          case '*':
            return resultDisplayValue * +number;
          case '/':
            return resultDisplayValue / +number;
          default:
            return 0;
        }
      });
      setNumber('0');
      // setNextEnteredNumber(+displayValue);
    }
  };

  const handleResultOfCalculation = (value: string) => {
    console.log('btnClick==>', value);

    if ('+-/*'.includes(evaluatedExpression[evaluatedExpression.length - 1])) {
      const updatedEvaluatedExpression = [...evaluatedExpression, number];
      setEvaluatedExpression(updatedEvaluatedExpression);
      console.log('updatedEvaluatedExpression==>', updatedEvaluatedExpression);
      

///////////////////////////////////////////////////////////////////
      const result = calculate(updatedEvaluatedExpression);
      console.log('result==>', result);
      setDisplayValue(String(result));
      setResult(true);
      setHistoryDisplayValue(updatedEvaluatedExpression.join(' '));
    }

    // setEvaluatedExpression((prev: any): any => [...prev, number]);

    // console.log('evaluatedExpression==>', evaluatedExpression);

    // setResult(true);
    // setHistoryDisplayValue(displayValue);

    // setDisplayValue('calculation');
    
  }

  return (
    <div style={calculatorStyle}>
      <div style={display}>
        <b style={{ color: '#5a5a5a', fontSize: '0.7rem', lineHeight: '30px', height: '30px' }}>{result && historyDisplayValue}</b>
        {displayValue}
        {/* {number} */}
      </div>
      <section style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', }}>
        <div style={buttonColStyle}>
          <div style={buttonStyle}>
            {buttonTopTextValue.map((value) => (
              <ButtonTopOperation key={value} value={value} onClick={() => console.log(value)} />
            ))}
          </div>
          <div style={buttonStyle}>
            {buttonTextValue.map((value) => (
              <ButtonNumb key={value} value={value} onClick={(event:any): void => handleButtonClick(event.target.textContent)} />
            ))}
          </div>
        </div>
        <div style={buttonMathStyle}>
          {buttonMathTextValue.map((value) => (
            <ButtonMathOperation
              key={value}
              value={value}
              onClick={(event:any): void => (value === '=') ? handleResultOfCalculation(event.target.textContent) : handleMathOperation(event.target.textContent)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

const calculatorStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#000',
  borderRadius: '1rem',
  maxWidth: '330px',
  width: '100%',
  padding: '1rem',
  margin: '0 auto',
  marginTop: '0.5rem',
};

const display: React.CSSProperties = {
  marginBottom: '1rem',
  textAlign: 'right',
  color: '#fff',
  fontSize: '2rem',
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
}

const buttonColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const buttonStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.5rem',
  width: '241px',
  margin: '0 auto',
  alignItems: 'center',
  justifyContent: 'center',
};

const buttonMathStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  alignItems: 'center',
  justifyContent: 'center',
};

export default Button;