pipeline {
    agent any

    parameters {
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Select the Playwright browser project to run'
        )
        choice(
            name: 'TEST_TAG',
            choices: ['@Smoke', '@Regression', 'ALL'],
            description: 'Select the test tag to run by default. Choose ALL to run the full suite.'
        )
        string(
            name: 'ENV_NAME',
            defaultValue: 'dev',
            description: 'Environment name used by the Playwright config'
        )
    }

    triggers {
        cron('H 2 * * *')
    }

    environment {
        CI = 'true'
        SECRET_KEY = credentials('SECRET_KEY')
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    def dockerAvailable = false
                    if (isUnix()) {
                        dockerAvailable = sh(script: 'docker --version', returnStatus: true) == 0
                    } else {
                        dockerAvailable = bat(script: 'docker --version', returnStatus: true) == 0
                    }

                    if (dockerAvailable) {
                        if (isUnix()) {
                            sh "docker build -t playwright-jenkins:${env.BUILD_NUMBER} ."
                        } else {
                            bat "docker build -t playwright-jenkins:%BUILD_NUMBER% ."
                        }
                    } else {
                        echo 'Docker is not available on this Jenkins agent. Skipping Docker build.'
                    }
                }
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    def testArgs = []
                    testArgs.add("--project=${params.BROWSER}")

                    if (params.TEST_TAG != 'ALL') {
                        testArgs.add("--grep=${params.TEST_TAG}")
                    }

                    def dockerAvailable = false
                    if (isUnix()) {
                        dockerAvailable = sh(script: 'docker --version', returnStatus: true) == 0
                    } else {
                        dockerAvailable = bat(script: 'docker --version', returnStatus: true) == 0
                    }

                    if (dockerAvailable) {
                        def dockerWorkspace = env.WORKSPACE.replace('\\', '/')
                        def command = ""

                        if (isUnix()) {
                            command = "docker run --rm --network=host --shm-size=1g -v \"${dockerWorkspace}:/workspace\" -w /workspace -e CI=true -e SECRET_KEY=${env.SECRET_KEY} -e Env_Name=${params.ENV_NAME} playwright-jenkins:${env.BUILD_NUMBER} sh -c \"npx playwright test ${testArgs.join(' ')}\""
                            echo "Running command: ${command}"
                            catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                                sh command
                            }
                        } else {
                            command = "docker run --rm --network=host --shm-size=1g -v \"${dockerWorkspace}:/workspace\" -w /workspace -e CI=true -e SECRET_KEY=${env.SECRET_KEY} -e Env_Name=${params.ENV_NAME} playwright-jenkins:%BUILD_NUMBER% sh -c \"npx playwright test ${testArgs.join(' ')}\""
                            echo "Running command: ${command}"
                            catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                                bat command
                            }
                        }
                    } else {
                        echo 'Docker is not available on this Jenkins agent. Running tests locally.'
                        withEnv(["CI=true", "SECRET_KEY=${env.SECRET_KEY}", "Env_Name=${params.ENV_NAME}"]) {
                            if (isUnix()) {
                                sh 'npm install --no-audit --no-fund'
                                sh 'npx playwright install chromium'
                                sh "npx playwright test ${testArgs.join(' ')}"
                            } else {
                                bat 'npm install --no-audit --no-fund'
                                bat 'npx playwright install chromium'
                                bat "npx playwright test ${testArgs.join(' ')}"
                            }
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'test-results/junit-report.xml'
            publishHTML([allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                reportTitles: 'Playwright Results'])
            archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-report/**, test-results/**', fingerprint: true
        }

        success {
            script {
                try {
                    mail to: 'pushpqa1@gmail.com',
                        subject: "Jenkins Playwright Build SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                        body: "The Playwright pipeline completed successfully.\nBuild URL: ${env.BUILD_URL}"
                } catch (Exception e) {
                    echo "Email notification skipped: ${e.getMessage()}"
                }
            }
        }

        failure {
            script {
                try {
                    mail to: 'pushpqa1@gmail.com',
                        subject: "Jenkins Playwright Build FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                        body: "The Playwright pipeline failed.\nPlease review the report and logs.\nBuild URL: ${env.BUILD_URL}"
                } catch (Exception e) {
                    echo "Email notification skipped: ${e.getMessage()}"
                }
            }
        }
    }
}
