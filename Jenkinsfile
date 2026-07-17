pipeline {
    agent {
        dockerfile {
            filename 'Dockerfile'
            args '--network=host --shm-size=1g'
        }
    }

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
        choice(
            name: 'ENV_NAME',
            choices: ['dev', 'qa', 'prod'],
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

        stage('Install Dependencies') {
            steps {
                sh 'npm install --no-audit --no-fund'
                sh 'npx playwright install chromium'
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

                    def command = "Env_Name=${params.ENV_NAME} npx playwright test ${testArgs.join(' ')}"
                    echo "Running command: ${command}"

                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        sh command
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
            mail to: 'pushpqa1@gmail.com',
                subject: "Jenkins Playwright Build SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: "The Playwright pipeline completed successfully.\nBuild URL: ${env.BUILD_URL}"
        }

        failure {
            mail to: 'pushpqa1@gmail.com',
                subject: "Jenkins Playwright Build FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: "The Playwright pipeline failed.\nPlease review the report and logs.\nBuild URL: ${env.BUILD_URL}"
        }
    }
}
