import React from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import { DateTime } from 'luxon';
import { MiniArea } from 'ant-design-pro/lib/Charts';
import { Tabs, Col, Menu } from 'antd';
import 'ant-design-pro/dist/ant-design-pro.css';

import { StyledTitle as Title } from '../../../../fields/Title';
import { StyledContainer } from '../../../../../styles/StyledComponents';

const visitData = [];
const beginDay = new Date().getTime();
for (let i = 0; i < 7; i += 1) {
  visitData.push({
    x: moment(new Date(beginDay - 1000 * 60 * 60 * 24 * i)).format(
      'YYYY-MM-DD'
    ),
    // y: i === 0 ? Math.floor(Math.random() * 100) + 10: 0,
    y: Math.floor(Math.random() * 100)
  });
}

export const StudentEngagementGraph = () => {
  return (
    <div>
      <MiniArea height={350} data={visitData.reverse()} />
    </div>
  );
};
