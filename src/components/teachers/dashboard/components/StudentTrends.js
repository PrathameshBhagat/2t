import React from 'react';
import {
  Chart,
  Axis,
  Tooltip,
  Point,
  Interval
} from 'bizcharts';
import { Switch } from 'antd';

const StudentTrends = ({ myStudents }) => {
  const studentData = myStudents.map(student => {
    return {
      name: student.firstName,
      vote: Math.floor(Math.random() * 1000) + 200
    };
  });

  var data = [
    {
      name: `${myStudents.firstName}`,
      vote: 35654
    },
    {
      name: 'Damon',
      vote: 65456
    },
    {
      name: 'Patrick',
      vote: 45724
    },
    {
      name: 'Mark',
      vote: 13654
    }
  ];
  var imageMap = {
    james: 'https://zos.alipayobjects.com/rmsportal/mYhpaYHyHhjYcQf.png',
    Damon: 'https://zos.alipayobjects.com/rmsportal/JBxkqlzhrlkGlLW.png',
    Patrick: 'https://zos.alipayobjects.com/rmsportal/zlkGnEMgOawcyeX.png',
    Mark: 'https://zos.alipayobjects.com/rmsportal/KzCdIdkwsXdtWkg.png'
  };
  const scale = {
    vote: {
      min: 0
    }
  };
  return (
    <Chart
      data={studentData}
      padding={[60, 20, 40, 60]}
      scale={scale}
      autoFit
      height={600}
    >
      <Axis
        name='vote'
        labels={null}
        title={null}
        line={null}
        tickLine={null}
      />
      <Interval
        position={`${myStudents.firstName}*vote`}
        color={['name', ['#7f8da9', '#fec514', '#db4c3c', '#daf0fd']]}
      />
      <Tooltip />
      <Point
        position={`${myStudents.firstName}*vote`}
        size={60}
        shape={[
          'name',
          function (name) {
            return ['image', imageMap[name]];
          }
        ]}
      />
      {console.log(myStudents)}
    </Chart>
  );
};

export default StudentTrends;
