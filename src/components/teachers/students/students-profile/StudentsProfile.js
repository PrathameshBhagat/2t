import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Row,
  Col,
  List as AList,
  Tag,
  Upload,
  message,
  Dropdown,
  Menu
} from 'antd';
import {
  DownOutlined,
  LeftOutlined,
  UploadOutlined
} from '@ant-design/icons';

import { MainLayout, SecondaryLayout, StyledContainer, StyledContent } from '../../../../styles/StyledComponents';
import { StyledInput, StyledLink } from '../../../fields/renderFields';
import { StyledTitle as Title } from '../../../fields/Title';
import { StyledButton } from '../../../fields/Button';
import { SiderNav } from '../../../template/SiderNav';
import { dispatch } from '../../../../store';
import { handleStudentsDashboardRequest, handleStudentProfileRequest } from '../../../../modules/students/redux';

import { TimelineChart } from 'ant-design-pro/lib/Charts';
import Auditory from '../../../../assets/enrollment/auditory.svg';
import HandsOn from '../../../../assets/enrollment/hands-on.svg';
import ReadingIcon from '../../../../assets/enrollment/reading.svg';
import VisualIcon from '../../../../assets/enrollment/visual.svg';
import NotSureIcon from '../../../../assets/enrollment/not-sure.svg';
import StudentDialogue from './StudentDialogue';

const data = {
  name: 'file',
  action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
  headers: {
    authorization: 'authorization-text'
  },
  onChange (info) {
    if (info.file.status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  }
};

const chartData = [];
for (let i = 0; i < 20; i += 1) {
  chartData.push({
    x: new Date().getTime() + 1000 * 60 * 30 * i,
    y1: Math.floor(Math.random() * 100) + 1000,
    y2: Math.floor(Math.random() * 100) + 10
  });
}

const dynamicMenu = (classrooms) => {
  return (
    <Menu>
      <Menu.Item>
        <Link to='#'>All</Link>
      </Menu.Item>
      {classrooms.map((classroom) => (
        <Menu.Item key={classroom.id}>
          <Link to='#'>{classroom.title}</Link>
        </Menu.Item>
      ))}
    </Menu>
  );
};

const learningStylesMapByName = {
  visual: VisualIcon,
  auditory: Auditory,
  'hands-on': HandsOn,
  reading: ReadingIcon,
  'not-sure': NotSureIcon
};

class StudentProfilePage extends Component {
  componentDidMount () {
    console.log('StudentsPageR#componentDidMount');
    const studentId = this.props.match.params.studentId;
    dispatch(handleStudentProfileRequest(studentId));
  }

  render () {
    const { student = { firstName: '', lastName: '', learningStyles: [] }, isLoading } = this.props;
    console.log('StudentProfilePage, student: ', student);
    const menuItems = (
      <Menu>
        <Menu.Item key='auditory'>
          <img src={Auditory} width='150px' style={{ display: 'block', margin: '0 auto' }} alt='' />
        </Menu.Item>
        <Menu.Item key='hands-on'>
          <img src={HandsOn} width='150px' style={{ display: 'block', margin: '0 auto' }} alt='' />
        </Menu.Item>
        <Menu.Item key='reading'>
          <img src={ReadingIcon} width='150px' style={{ display: 'block', margin: '0 auto' }} alt='' />
        </Menu.Item>
        <Menu.Item key='visual'>
          <img src={VisualIcon} width='150px' style={{ display: 'block', margin: '0 auto' }} alt='' />
        </Menu.Item>
        <Menu.Item key='not-sure'>
          <img src={NotSureIcon} width='150px' style={{ display: 'block', margin: '0 auto' }} alt='' />
        </Menu.Item>
      </Menu>
    );

    return (
      <MainLayout hasSider>
        <SiderNav />
        <SecondaryLayout>
          <StyledContent>
            <Row>
              <Col xl={24}>
                <Title level={3}>
                  <StyledLink style={{ color: '#333' }} to='/teacher/students'>
                    <LeftOutlined /> {student.firstName}{' '}{student.lastName}
                  </StyledLink>
                </Title>
              </Col>
              {/* PROFILE IMAGE INPUT */}
              <Col xl={24} style={{ margin: '10px 0' }}>
                <div>
                  <UserAvatar size={50} student={student} />
                </div>
                <small>Profile Image</small>
              </Col>
              {/* EMAIL INPUT */}
              <Col xl={8} style={{ margin: '10px 0' }}>
                <small>Email Address</small>
                <StyledInput
                  style={{ background: '#eee' }}
                  type='email'
                  value={student.email}
                  disabled
                />
              </Col>
              <Col xl={16} />
              {/* LEARNER TYPE INPUT */}
              <Col xl={8} style={{ margin: '10px 0' }}>
                <small>Learner Type</small>
                <br />
                <br />
                <Row gutter={[16, 16]}>
                  {student.learningStyles.map((learningStyle, index) => (
                    <Col key={index}>
                      <img src={learningStylesMapByName[learningStyle]} width='150px' style={{ display: 'block', margin: '0 auto' }} alt={learningStyle} />
                    </Col>
                  ))}
                </Row>
                {/* <StyledInput style={{background: '#eee'}} type="email">
                </StyledInput> */}
              </Col>
              <Col xl={16} />
              {/* STUDENT PROGRESS */}
              <Col xl={8} style={{ margin: '10px 0' }}>
                <StudentDialogue />
              </Col>
              <Col xl={16} />
            </Row>
          </StyledContent>
        </SecondaryLayout>
      </MainLayout>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    student: state.students.profile,
    isLoading: state.students.isLoading
  };
};

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(StudentProfilePage);
