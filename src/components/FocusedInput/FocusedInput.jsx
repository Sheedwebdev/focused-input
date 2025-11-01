import React  from 'react';
import styled from 'styled-components';

  function FocusedInput() {
    const [name, setName] = React.useState("");
    const inputRef = React.useRef();
    const id = React.useId();

    const handleClick = function() {
      inputRef.current.focus();
      inputRef.current.placeholder = "Type your name here"
    }

    return (
      <Wrapper>
        <Form onSubmit={(e) => {
          e.preventDefault();
        }}>
          <label htmlFor={id}>Name:</label>
          <input 
            ref={inputRef}
            type='text'
            id={id}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </Form>
        <FocusButton onClick={handleClick} aria-label='Focus the name input field '>Focus Me</FocusButton>
      </Wrapper>
    );
  }

  const FocusButton = styled.button`
    background-color: hsl(277deg 87% 53%);
    color: hsl(0deg 0% 100%);
    font-size: 1rem;
    padding: 10px;
    transition: background-color 0.25s ease;

    &:hover {
      background-color: hsl(282deg 100% 38%);
    }
  `;

  const Form = styled.form`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 10px;
    background-color: hsl(0deg 0% 60%);
    width: 275px;
    height: 50px;
    border-radius: 20px;
  `;

  const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
    overflow-y: auto;
    padding: 40px 0;
    gap: 30px;
  `;
export default FocusedInput;