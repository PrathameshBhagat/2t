import React from 'react';
import { Col, Dropdown, Menu, Row } from 'antd';
import { StyledInput } from '../../../fields/renderFields';
import { InputControl, SimpleSelectControl, SimpleSelectControlR } from '../../../fields/Fields';
import { Field as FField } from 'react-final-form';
import { MinusCircleOutlined } from '@ant-design/icons';

const learningStyleOptions = [
  {
    label: 'Not Sure',
    value: 'not-sure'
  },
  {
    label: 'Auditory',
    value: 'auditory'
  },
  {
    label: 'Visual',
    value: 'visual'
  },
  {
    label: 'Hands On',
    value: 'hands-on'
  },
  {
    label: 'Reading',
    value: 'reading'
  }
];

export const HintItem = ({ name, index, remove }) => (
  <Row gutter={[{ xs: 8, sm: 16, md: 24, lg: 32 }, 16]}>
    <Col xl={6} style={{ paddingTop: 0 }}>
      <FField
        name={`${name}.hint`}
        component={InputControl}
        type='text'
        placeholder='https://www.link.com'
        initialValue=''
        // validate={validations.required}
      />
    </Col>
    <Col xl={3} style={{ paddingTop: 0 }}>
      <FField
        name={`${name}.learningStyle`}
        initialValue='not-sure'
        component={SimpleSelectControlR}
        options={learningStyleOptions}
      />
    </Col>
    <Col flex='none'>
      <MinusCircleOutlined
        className='dynamic-delete-button'
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          remove(index);
        }}
      />
    </Col>
  </Row>
);
