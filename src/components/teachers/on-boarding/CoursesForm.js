import React from 'react';
import { withRouter } from 'react-router-dom';
import { Col, Row, Tag } from 'antd';
import { Field } from 'react-final-form';

import { SelectControl } from '../../fields/Fields';
import { StyledButton } from '../../fields/Button';
import { FormattedMessage } from 'react-intl';
import { YellowUnderline } from '../../../styles/StyledComponents';

const OPTIONS = [
  'Algebra 1',
  'Geometry',
  'Chemistry',
  'Biology',
  'Literature',
  'History',
  'Science',
  'English'
];

const OPTIONS_OBJ = {
  'Algebra 1': 'gold',
  Geometry: 'orange',
  Chemistry: 'green',
  Biology: 'cyan',
  Literature: 'geekblue',
  History: 'green',
  Science: 'volcano',
  English: 'red'
};

const tagRender = (props) => {
  const { label, value, closable, onClose } = props;
  return (
    <Tag color={OPTIONS_OBJ[value]} closable={closable} onClose={onClose} style={{ marginRight: 3 }}>
      {label}
    </Tag>
  );
};

const CoursesForm = (props) => {
  const { match } = props;

  return (
    <>
      <YellowUnderline>
        <FormattedMessage id={`on-boarding.${match.params.step}.main.title`} />
      </YellowUnderline>
      <Row gutter={[16, 16]}>
        <Col xl={16}>
          <Field
            name='classes'
            component={SelectControl}
            tagRender={tagRender}
            options={OPTIONS}
            mode='multiple'
            size='large'
            value={[]}
            format={value => value || []}
            type='text'
            placeholder='Add your classes'
          />
        </Col>
        <Col xl={3}>
          <StyledButton style={{ borderRadius: 6, color: '#fff' }}>
            ADD
          </StyledButton>
        </Col>
      </Row>
      <div>
        <p>Please select from our suggestions:</p>
        <Row gutter={12}>
          {OPTIONS.map((option, index) => (
            <Tag
              key={index}
              color={OPTIONS_OBJ[option]}
              closable
              onClose={(e) => { console.log('remove option from list, option', option); }}
              style={{ margin: 5, padding: '10px 20px' }}
            >
              {option}
            </Tag>
          ))}
        </Row>
      </div>
    </>
  );
};

export default withRouter(CoursesForm);
