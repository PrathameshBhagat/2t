import React, { Component } from 'react';
import { connect } from 'react-redux';
import SiderNav from '../../template/SiderNav';
import { MainLayout, NewButton, SecondaryLayout, StyledButton, StyledContainer, StyledContent } from '../../../styles/StyledComponents';
import OrganizationForm from './OrganizationForm';
import { Avatar, Col, Divider, Row } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import Title from 'antd/lib/typography/Title';
import { Link } from 'react-router-dom';
import { TeacherLayout } from '../../layouts/TeacherLayout';
import { UserAvatar } from '../../users/UserAvatar';

class OrganizationPage extends Component {
  render () {
    const { isLoading, user = {}, teacher } = this.props;
    const onChange = (e) => {
      console.log(`radio checked:${e.target.value}`);
    };
    return (
      <TeacherLayout user={user} teacher={teacher}>
        <Row gutter={16} justify='center' style={{ width: '100%' }}>
          <Col>
            <Title level={3}>
              Organizations
            </Title>
          </Col>
          <Col flex={1}>
            <NewButton>
              NEW ORGANIZATION
            </NewButton>
          </Col>
        </Row>
        <br />
        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col sm={20} xl={10}>
            <StyledContainer style={{ padding: 10 }}>
              <Row gutter={[16, 0]} align='middle'>
                <Col>
                  <UserAvatar src={teacher && teacher.avatar && teacher.avatar.url || ''} />
                </Col>
                <Col flex={1}>
                  <strong style={{ fontSize: 16, marginRight: 10 }}>{teacher && teacher.firstName}{' '}{teacher && teacher.lastName}</strong>
                  <small>Owner</small>
                </Col>
                <Col>
                  <StyledButton style={{ background: '#8053D7', color: '#fff' }}>Settings</StyledButton>
                </Col>
                <Col>
                  <StyledButton style={{ background: 'darkgray', color: '#fff' }}>Leave</StyledButton>
                </Col>
              </Row>
            </StyledContainer>
          </Col>
        </Row>
        <br />
        <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col sm={20} xl={10}>
            <Title level={4}>Transform accounts</Title>
            <Divider />
            <Link to='/teacher/organizations/plans'>
              <StyledButton style={{ background: '#8053D7', color: '#fff' }}>Turn theTutorB into an organization</StyledButton>
            </Link>
          </Col>
        </Row>
      </TeacherLayout>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    user: state.auth.user,
    teacher: state.teachers.profile,
    isLoading: state.auth.isLoading
  };
};

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(OrganizationPage);
