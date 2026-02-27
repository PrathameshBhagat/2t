import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import { Col, Row } from 'antd';

import SiderNav from '../../template/SiderNav';
import { MainLayout, SecondaryLayout, StyledContent } from '../../../styles/StyledComponents';
import ProfileForm from './ProfileForm';
import LoadingSpinner from '../../../lib/components/loadingSpinner';
import { dispatch } from '../../../store';
import { handleTeacherProfileRequest } from '../../../modules/teachers/redux';
import env from '../../../lib/env';
import { TeacherLayout } from '../../layouts/TeacherLayout';

function ProfilePage (props) {
  const { isLoading, user = {}, teacher = {} } = props;

  return (
    <TeacherLayout user={user} teacher={teacher}>
      <LoadingSpinner spinning={isLoading} fullscreen>
        <ProfileForm teacher={teacher} isLoading={isLoading} />
        <Row style={{ margin: '15px auto' }} gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
          <Col xs={24} sm={20} xl={8}>
            <Link to={{ pathname: `https://app.termly.io/notify/${env.REACT_APP_TERMLY_LUSPI_UUID}` }} target='_blank' style={{ textDecoration: 'underline' }}> Do Not Sell or Share My Personal information</Link>
          </Col>
          <Col xs={24} sm={20} xl={8}>
            <Link to={{ pathname: `https://app.termly.io/notify/${env.REACT_APP_TERMLY_LUSPI_UUID}` }} target='_blank' style={{ textDecoration: 'underline' }}> Limit the Use Of My Sensitive Personal Information</Link>
          </Col>
        </Row>
      </LoadingSpinner>
    </TeacherLayout>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.auth.user,
    teacher: state.teachers.profile,
    isLoading: state.teachers.isLoading
  };
};

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(ProfilePage);
