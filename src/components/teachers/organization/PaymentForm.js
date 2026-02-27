// NPM PACKAGES
import React from 'react';
import { Row, Col, Divider, Form, Select } from 'antd';
import { Field as FField, Form as FForm } from 'react-final-form';
import MakeAsyncFunction from 'react-redux-promise-listener';
// STORE
import { promiseListener } from '../../../store';
// UTILS
import {
  PRODUCTS_PRICES_REQUEST,
  PRODUCTS_PRICES_SUCCESS,
  PRODUCTS_PRICES_FAILURE
} from '../../../modules/account/redux';
import * as validations from '../../../utils/validations';
// COMPONENTS
import { capitalize } from '../../fields/renderFields';
import { InputControl, EmailInputControl } from '../../fields/Fields';
import { StyledButton } from '../../fields/Button';

export const PaymentForm = ({ isLoading }) => {
  return (
    <MakeAsyncFunction
      listener={promiseListener}
      start={PRODUCTS_PRICES_REQUEST}
      resolve={PRODUCTS_PRICES_SUCCESS}
      reject={PRODUCTS_PRICES_FAILURE}
    >
      {(onSubmit) => (
        <FForm
          style={{ textAlign: 'center' }}
          onSubmit={onSubmit}
          render={({
            submitError,
            handleSubmit,
            submitting,
            hasValidationErrors,
            hasSubmitErrors,
            dirtySinceLastSubmit
          }) => (
            <div>
              {isLoading && <div>Loading...</div>}
              {submitError && <div className='error'>{submitError}</div>}
              <Form onFinish={handleSubmit}>
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  {/* MONTHLY SUBSCRIPTION */}
                  <Col xl={12} sm={20} xs={24}>
                    <strong>Monthly Subscription</strong>
                    <small style={{ float: 'right' }}>pay yearly</small>
                    <Divider orientation='center' />
                  </Col>
                </Row>
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  {/* CHOOSE PLAN */}
                  <Col xl={8} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      PLAN
                    </small>
                    <Divider style={{ margin: '10px 0px' }} />
                    <strong>Team</strong>
                  </Col>
                  <Col xl={4} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      NUMBER OF USERS
                    </small>
                    <FField
                      name='users'
                      component={InputControl}
                      parse={(value) => value && value.toLowerCase()}
                      // format={capitalize}
                      // validate={validations.composeValidators(
                      //   validations.required,
                      //   validations.minLength(2),
                      //   validations.maxLength(20)
                      // )}
                      type='string'
                      placeholder='# of users'
                    />
                  </Col>
                </Row>
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  {/* PRICING PER MONTH */}
                  <Col xl={8} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      PRICE / MONTH
                    </small>
                    <Divider style={{ margin: '10px 0px' }} />
                    <strong>$4 per user x1</strong>
                  </Col>
                  <Col xl={4} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      TOTAL
                    </small>
                    <Divider style={{ margin: '10px 0px' }} />
                    <strong>$4</strong>
                  </Col>
                </Row>
                <br />
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  {/* FIRST NAME */}
                  <Col xl={6} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      First Name
                    </small>
                    <FField
                      name='firstName'
                      component={InputControl}
                      type='text'
                      placeholder='First Name*'
                      parse={(value) => value && value.toLowerCase()}
                      format={capitalize}
                      validate={validations.composeValidators(
                        validations.required,
                        validations.minLength(2),
                        validations.maxLength(20)
                      )}
                    />
                  </Col>
                  {/* LAST NAME */}
                  <Col xl={6} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Last Name
                    </small>
                    <FField
                      name='lastName'
                      component={InputControl}
                      parse={(value) => value && value.toLowerCase()}
                      format={capitalize}
                      validate={validations.composeValidators(
                        validations.required,
                        validations.minLength(2),
                        validations.maxLength(20)
                      )}
                      type='text'
                      placeholder='Last Name*'
                    />
                  </Col>
                </Row>
                {/* EMAIL */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={12} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Email
                    </small>
                    <FField
                      name='email'
                      component={EmailInputControl}
                      type='text'
                      placeholder='Billing Email*'
                      validate={validations.composeValidators(
                        validations.required,
                        validations.email
                      )}
                    />
                  </Col>
                </Row>
                {/* CARD NUMBER */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={12} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Card Number
                    </small>
                    <FField
                      name='card-number'
                      component={InputControl}
                      type='text'
                      placeholder='Card Number*'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                </Row>
                {/* EXPIRATION DATE */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={5} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Expiration Date (Month)
                    </small>
                    <FField
                      name='expiration-month'
                      style={{ width: '100%' }}
                      component={Select}
                      type='text'
                      placeholder='Select One'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                  <Col xl={5} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Expiration Date (Year)
                    </small>
                    <FField
                      name='expiration-year'
                      style={{ width: '100%' }}
                      component={Select}
                      type='text'
                      placeholder='Select One'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                  {/* CVV */}
                  <Col xl={2} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      CVV
                    </small>
                    <FField
                      name='cvv'
                      component={InputControl}
                      type='text'
                      placeholder='CVV'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                </Row>
                {/* COUNTRY */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={12} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Country
                    </small>
                    <FField
                      name='country'
                      style={{ width: '100%' }}
                      component={Select}
                      type='text'
                      placeholder='Select One'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                </Row>
                <br />
                {/* STATE */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={12} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      State
                    </small>
                    <FField
                      name='state'
                      component={InputControl}
                      type='text'
                      placeholder='State'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                </Row>
                {/* ZIP CODE */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={6} sm={20} xs={24}>
                    <small style={{ display: 'flex', justifyContent: 'left' }}>
                      Postal Code
                    </small>
                    <FField
                      name='postal-code'
                      component={InputControl}
                      type='text'
                      placeholder='Postal Code'
                      validate={validations.composeValidators(
                        validations.required
                      )}
                    />
                  </Col>
                  <Col xl={6} />
                </Row>
                {/* SAVE PAYMENT METHOD */}
                <Row
                  justify='center'
                  gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}
                >
                  <Col xl={12} sm={20} xs={24}>
                    <StyledButton
                      size='large'
                      type='primary'
                      htmlType='submit'
                      disabled={
                        submitting ||
                        ((hasSubmitErrors || hasValidationErrors) &&
                          !dirtySinceLastSubmit)
                      }
                      loading={isLoading || submitting}
                      block
                    >
                      Save payment method
                    </StyledButton>
                  </Col>
                </Row>
                <br />
              </Form>
            </div>
          )}
        />
      )}
    </MakeAsyncFunction>
  );
};
