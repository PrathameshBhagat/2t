import React from 'react';
import { Radio } from 'antd';
import { Link } from 'react-router-dom';
import { StyledButton, StyledRadio } from '../../../../styles/StyledComponents';

const onChange = (e) => {
  console.log(`radio checked:${e.target.value}`);
};

export const SetOptions = (props) => {
  return (
    <>
      <StyledRadio
        onChange={onChange}
        buttonStyle='solid'
        style={{ marginBottom: 16 }}
      >
        <Radio.Button
          value='chemistry'
          style={{ borderRadius: 6, border: 'none', marginRight: 10 }}
        >
          Chemistry
        </Radio.Button>
        <Radio.Button
          value='math'
          style={{ borderRadius: 6, border: 'none', marginRight: 10 }}
        >
          Math
        </Radio.Button>
        <Radio.Button
          value='literature'
          style={{ borderRadius: 6, border: 'none', marginRight: 10 }}
        >
          Literature
        </Radio.Button>
        <Link to='/teacher/question-sets/create-question-set'>
          <StyledButton
            style={{ float: 'right', background: 'none', color: '#8053D7' }}
          >
            + Create new set
          </StyledButton>
        </Link>
      </StyledRadio>
    </>
  );
};
