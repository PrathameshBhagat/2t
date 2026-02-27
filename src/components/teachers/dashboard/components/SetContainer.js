import React from 'react';
import { Row, Col, Checkbox, Rate, List as AList, Typography } from 'antd';
import { StyledContainer } from '../../../../styles/StyledComponents';
import { FireOutlined, RightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title } = Typography;
// ICONS FOR DIFFICULTY
const customIcons = {
  1: <FireOutlined />,
  2: <FireOutlined />,
  3: <FireOutlined />,
  4: <FireOutlined />,
  5: <FireOutlined />
};

export const SetContainer = ({ myQuestionSets }) => {
  return (
    <>
      <StyledContainer style={{ borderLeft: '20px solid #D7753E', padding: 5 }}>
        <Row
          justify='center'
          align='middle'
          gutter={[16, 16]}
          style={{ width: '100%' }}
        >
          <Col xl={1} xs={3}>
            <Checkbox />
          </Col>
          <Col xl={17} xs={21}>
            {/* <strong style={{fontSize: '1.2em'}}>Nucleiditis</strong> */}
            {/* MY QUESTION SETS ALIST */}
            <AList
              itemLayout='horizontal'
              dataSource={myQuestionSets}
              renderItem={(item, index) => {
                return (
                  <AList.Item
                    key={`${item.title}-${item.id}`}
                    style={{ width: '300px' }}
                  >
                    <AList.Item.Meta
                      title={
                        <Title level={5}>
                          <Link to={`/teacher/question-sets/${item.id}`}>
                            {item.title}
                          </Link>
                        </Title>
                      }
                      description='N/A'
                    />
                  </AList.Item>
                );
              }}
            />
            {/* <p>by Mr Teacher, Great High School, California</p> */}
          </Col>
          {/* DIFFICULTY SECTION */}
          <Col xl={6} xs={20}>
            <p style={{ fontWeight: 'bolder' }}>Difficulty</p>
            {/* <Divider orientation='left'/> */}
            <Rate
              character={({ index }) => {
                return customIcons[index + 1];
              }}
            />
            <Link to='/teacher/edit-question-set'>
              <RightOutlined style={{ float: 'right', fontSize: 20 }} />
            </Link>
          </Col>
        </Row>
      </StyledContainer>
    </>
  );
};
