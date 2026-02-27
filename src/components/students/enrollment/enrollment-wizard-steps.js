import React from 'react';
import { withRouter } from 'react-router-dom';
import { Steps } from 'antd';
import { StyledSteps } from '../../../styles/StyledComponents';

const { Step } = Steps;

const steps = [
  {
    title: 'Phone Number'
  },
  {
    title: 'Verify'
  },
  {
    title: 'Learning Styles'
  },
  {
    title: 'Done'
  }
];

const EnrollmentSteps = ({ match }) => {
  return (
    <StyledSteps size='small' current={parseInt(match.params.step, 10)} labelPlacement='vertical'>
      {steps.map(item => (
        <Step key={item.title} title={item.title} />
      ))}
    </StyledSteps>
  );
};

export default withRouter(EnrollmentSteps);
