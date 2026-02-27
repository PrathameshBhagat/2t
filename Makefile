SHELL := /bin/bash

GIT_TAG := $(shell git rev-parse --short HEAD 2> /dev/null)
BUILD_TAG := $(if $(BUILD_TAG),$(BUILD_TAG),tutord/2t:$(GIT_TAG))

SBX_S3_BUCKET := s3://sbx.tutord.io
DEV_S3_BUCKET := s3://app-dev.tutord.io
STG_S3_BUCKET := s3://stg.tutord.io
PROD_S3_BUCKET := s3://app-prod.tutord.io
SBX_CF_DIST_ID := E37OZBTDS9R6LN
DEV_CF_DIST_ID := ETGQ9IGHC63E4
STG_CF_DIST_ID := E2QKIJLWZ1PBFI
PROD_CF_DIST_ID := EB35V1Z8RF527
CF_DIST_ID := E2QKIJLWZ1PBFI

# Arguments
env ?= dev

init: deps

deps:
	@echo "*** Installing Deps ***"
	npm install

test:
	@echo "*** CI Tests Running ***"
	npm run format:dry
	npm run flow
	npm run test:ci

build-sbx:
	@echo "*** Build Sandbox ***"
	GIT_TAG=$(GIT_TAG) \
	REACT_APP_ENVIRONMENT="sandbox" \
	REACT_APP_BUILD_ENV="sandbox" \
	BUILD_ENV="sandbox" \
	NODE_ENV="sandbox" \
	REACT_APP_TUTORD_API_ORIGIN="https://sbx-api.tutord.io" \
	REACT_APP_STRIPE_PUBLISHABLE_KEY="pk_test_51IyTAlJt4oMS0AxAXxT1LBJzwsVY0IqkqQUbPBZXJNmgdfYiQPbeFRzOVKTSj0thBX2uyOj1KAq4lato7gPPQ5hY0066jAMTv7" \
	REACT_APP_GA_ID="G-G79YL5FW95" \
	REACT_APP_GTM_ID="GTM-5K34DPKC" \
	REACT_APP_TERMLY_CB_UUID="2d6f578e-97dd-4bf0-892e-09325dc75c4b" \
	REACT_APP_TERMLY_TCP_UUID="2ef8a31c-a16e-4968-b166-64da6375e9e9" \
	REACT_APP_TERMLY_PP_UUID="4033dd3c-bb10-4f13-9a1e-bb25c8e051a3" \
	REACT_APP_TERMLY_AUP_UUID="c81a1d2a-681f-4d1d-ad36-f8e3c03aef17" \
	REACT_APP_TERMLY_CP_UUID="be732464-3bcd-474f-9790-9c7827edadda" \
	DISABLE_ESLINT_PLUGIN="true" \
	REACT_APP_GIT_TAG=$(GIT_TAG) \
	REACT_APP_CODEBUILD_BUILD_NUMBER="manual" \
	GOOGLE_AUTH_URI=https://sbx.tutord.io \
    GOOGLE_CLIENT_ID=sbx \
    GOOGLE_CLIENT_SECRET=sbx \
    GOOGLE_CALLBACK_URL=https://sbx.tutord.io \

	npm run build

deploy-sbx: build-sbx
	@echo "*** Deploy Sandbox ***"
	aws s3 sync --acl public-read --delete ./build $(SBX_S3_BUCKET)/
	aws cloudfront create-invalidation --distribution-id $(SBX_CF_DIST_ID) --paths "/*"

build-dev:
	@echo "*** Build Dev ***"
	REACT_APP_GIT_TAG=$(GIT_TAG) \
	REACT_APP_ENVIRONMENT="development" \
	REACT_APP_BUILD_ENV="development" \
	BUILD_ENV="development" \
	NODE_ENV="development" \
	REACT_APP_TUTORD_API_ORIGIN="https://dev.api.tutord.io" \
	REACT_APP_STRIPE_PUBLISHABLE_KEY="pk_test_51PqNEeFWjdFm5w49ZPWjZovBE469vl1BHbi0Z1RzrWf6WuM5YtdxvIcZkgsLzW42vHnlvwjYBAO1xQKi1Dm09ir500wr9AJ12r" \
	REACT_APP_GA_ID="G-9VDF8NNZKT" \
	REACT_APP_GTM_ID="GTM-N6PKNWRD" \
	REACT_APP_TERMLY_CB_UUID="2d6f578e-97dd-4bf0-892e-09325dc75c4b" \
	REACT_APP_TERMLY_TCP_UUID="2ef8a31c-a16e-4968-b166-64da6375e9e9" \
	REACT_APP_TERMLY_PP_UUID="4033dd3c-bb10-4f13-9a1e-bb25c8e051a3" \
	REACT_APP_TERMLY_AUP_UUID="c81a1d2a-681f-4d1d-ad36-f8e3c03aef17" \
	REACT_APP_TERMLY_CP_UUID="be732464-3bcd-474f-9790-9c7827edadda" \
	DISABLE_ESLINT_PLUGIN="true" \
	npm run build

deploy-dev: build-dev
	@echo "*** Deploy Dev ***"
	aws s3 sync --delete ./build $(DEV_S3_BUCKET)/
	aws cloudfront create-invalidation --distribution-id $(DEV_CF_DIST_ID) --paths "/*"

build-stg:
	@echo "*** Build Staging ***"
	GIT_TAG=$(GIT_TAG) \
	REACT_APP_ENVIRONMENT="staging" \
	REACT_APP_BUILD_ENV="staging" \
	BUILD_ENV="staging" \
	NODE_ENV="staging" \
	REACT_APP_TUTORD_API_ORIGIN="https://stg-api.tutord.io" \
	REACT_APP_GA_ID="staging" \
	REACT_APP_TERMLY_UUID="36864b40-4a89-4fed-9aac-5ab2396984c4" \
	DISABLE_ESLINT_PLUGIN="true" \
	npm run build

deploy-stg: build-stg
	@echo "*** Deploy Staging ***"
	aws s3 sync --delete ./build $(STG_S3_BUCKET)/
	aws cloudfront create-invalidation --distribution-id $(STG_CF_DIST_ID) --paths "/*"

build-prod:
	@echo "*** Build Production ***"
	GIT_TAG=$(GIT_TAG) \
	REACT_APP_ENVIRONMENT="production" \
	REACT_APP_BUILD_ENV="production" \
	BUILD_ENV="production" \
	NODE_ENV="production" \
	REACT_APP_TUTORD_API_ORIGIN="https://api.tutord.io" \
	REACT_APP_STRIPE_PUBLISHABLE_KEY="pk_live_51IyTAlJt4oMS0AxAVTPJqiMfbwp4iiHZRYTtmnBB13EYB6t2n4k1HtJ2iXcOzJlzj71sw4krtI89ExzTg5ded9PQ008DYyGqPq" \
	REACT_APP_GA_ID="G-VT71KDYK1B" \
	REACT_APP_GTM_ID="GTM-MFVNLSXX" \
	REACT_APP_TERMLY_PP_UUID="4033dd3c-bb10-4f13-9a1e-bb25c8e051a3" \
	REACT_APP_TERMLY_TCP_UUID="2ef8a31c-a16e-4968-b166-64da6375e9e9" \
	REACT_APP_TERMLY_AUP_UUID="c81a1d2a-681f-4d1d-ad36-f8e3c03aef17" \
	REACT_APP_TERMLY_CP_UUID="be732464-3bcd-474f-9790-9c7827edadda" \
	npm run build

deploy-prod: build-prod
	@echo "*** Deploy Production ***"
	aws s3 sync --delete ./build $(PROD_S3_BUCKET)/
	aws cloudfront create-invalidation --distribution-id $(PROD_CF_DIST_ID) --paths "/*"

ci: deps test deploy-stg

.PHONY: deploy-staging deploy-prod ci
