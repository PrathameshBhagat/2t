import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { Col, Row } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { FormattedMessage } from 'react-intl';

import { CenteredContainer as Container } from '../fields/Container';
import TutorDOwl from '../../assets/tutord-signin-page.svg';
import { SignUpForm } from './SignUpForm';
import { BackPage, SignInUpCol, YellowUnderline, Img, BigTitle, WhiteText } from '../../styles/StyledComponents';
import Header from '../template/Header';

const SignUpPage = ({ isLoading }) => {
  const location = useLocation();
  const [formState, setFormState] = useState({
    email: '',
    orgName: '',
    orgId: '',
    uid: ''
  });

  useEffect(() => {
    const values = new URLSearchParams(location.search);

    if (values.get('email') && values.get('orgName') && values.get('orgId') && values.get('uid')) {
      setFormState({
        email: decodeURIComponent(values.get('email')),
        uid: values.get('uid'),
        orgName: decodeURIComponent(values.get('orgName')),
        orgId: values.get('orgId')
      });
    }
  }, [location.search]);

  return (
    <Container style={{ width: '100%' }}>
      <Row justify='center'>
        <Col xl={10} xs={24} style={{ paddingBottom: 30 }}>
          <Header />
          <div style={{ padding: '0px 24px', textAlign: 'center' }}>
            <BigTitle>TutorD</BigTitle>
            <Img src={TutorDOwl} alt='TutorD Owl' />
            <WhiteText>
              <FormattedMessage id='sign-up.title' />
            </WhiteText>
            <WhiteText style={{ fontSize: '1.5em' }}>
              <FormattedMessage id='sign-up.subTitle' />
            </WhiteText>
            <Link to='/'>
              <BackPage>
                <ArrowLeftOutlined style={{ marginRight: 5 }} />
                Back
              </BackPage>
            </Link>
          </div>
        </Col>
        <SignInUpCol xl={14} xs={24}>
          <YellowUnderline level={3}>
            Sign Up
          </YellowUnderline>
          <SignUpForm
            isLoading={isLoading}
            initialValues={{
              uid: formState.uid || '',
              email: formState.email || '',
              orgId: formState.orgId || '',
              orgName: formState.orgName || ''
            }}
          />
        </SignInUpCol>
      </Row>
    </Container>
  );
};

const mapStateToProps = (state) => {
  return {
    isLoading: state.signUp.isLoading
  };
};

export default connect(mapStateToProps, {})(SignUpPage);