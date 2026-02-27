import React from 'react';
import { Row, Col } from 'antd';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { IconContainer, InfoContainer } from '../../../../styles/StyledComponents';
import Students from '../../../../assets/students.svg';
import Notifications from '../../../../assets/notification.svg';
import CohortDrafts from '../../../../assets/cohort-drafts.svg';
import CompletedSets from '../../../../assets/completed-sets.svg';

export const IconSection = () => {
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xl={16}>
          <Row gutter={[16, 16]}>
            <Col xs={12} xl={6}>
              <IconContainer>
                <img src={Students} alt='' />
              </IconContainer>
            </Col>
            <Col xs={12} xl={6}>
              <IconContainer>
                <img src={CompletedSets} alt='' />
              </IconContainer>
            </Col>
            <Col xs={12} xl={6}>
              <IconContainer>
                <img src={Notifications} alt='' />
              </IconContainer>
            </Col>
            <Col xs={12} xl={6}>
              <IconContainer>
                <img src={CohortDrafts} alt='' />
              </IconContainer>
            </Col>
            <Col xs={24} xl={24}>
              <InfoContainer style={{ height: '350px' }} />
            </Col>
          </Row>
        </Col>
        <Col xs={24} xl={8}>
          <Row gutter={[16, 16]}>
            {/* CALENDAR CONTAINER */}
            <Col style={{ width: '100%' }}>
              <InfoContainer style={{ height: '300px', width: '100%' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    height: '100%'
                  }}
                >
                  {/* <Calendar onChange={onChange} value={state.date} /> */}
                </div>
              </InfoContainer>
            </Col>
            <Col style={{ width: '100%' }}>
              <InfoContainer
                style={{ height: '200px', width: '100%' }}
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};
