import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Layout,
  Button,
  Empty,
  Form as AForm,
  Row,
  Col,
  Select,
  Space,
  Divider,
  Form,
  Rate,
  Typography,
  List as AList, Avatar
} from 'antd';
import { Field as FField, Form as FForm } from 'react-final-form';
import { FieldArray as FFieldArray } from 'react-final-form-arrays';
import { InputControl, RatingControl, SimpleSelectControl, FieldsControl } from '../../../fields/Fields';
import { UserOutlined } from '@ant-design/icons';

const { Title } = Typography;

export const StudentEnrollmentItem = ({ name, index }) => {
  return (
    <FieldsControl names={[`${name}.enrolledStudents`]}>
      {(fieldsState) => {
        const enrolledStudents = fieldsState[`${name}.enrolledStudents`].input.value;
        console.log('enrolledStudents: ', enrolledStudents);

        return (
          <div>
            studentItem + {index}
          </div>
        );
      }}
    </FieldsControl>
  );
};
