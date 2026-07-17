pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.58.2-noble'
            args '--ipc=host'
        }
    }

    triggers {
        cron('H 2 * * *')
    }

    parameters {
        choice(
            name: 'TEST_SCRIPT',
            choices: ['test:smoke', 'test:regression'],
            description: 'Select test script'
        )

        choice(
            name: 'TEST_ENV',
            choices: ['pp', 'dev'],
            description: 'Select environment'
        )

        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Select browser'
        )
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'SECRET_KEY',
                        variable: 'SECRET_KEY'
                    )
                ]) {
                    sh """
                        TEST_ENV=${params.TEST_ENV} \
                        npm run ${params.TEST_SCRIPT} -- \
                        --project=${params.BROWSER}
                    """
                }
            }
        }
    }

    post {
        always {
            junit(
                testResults: 'test-results/**/*.xml',
                allowEmptyResults: true
            )

            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            archiveArtifacts(
                artifacts: 'playwright-report/**/*, test-results/**/*',
                allowEmptyArchive: true
            )
        }

        success {
            emailext(
                to: 'pushpqa1@gmail.com',
                subject: "PASSED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: """
                    Playwright tests passed.

                    Environment: ${params.TEST_ENV}
                    Script: ${params.TEST_SCRIPT}
                    Browser: ${params.BROWSER}

                    Build: ${env.BUILD_URL}
                """
            )
        }

        failure {
            emailext(
                to: 'pushpqa1@gmail.com',
                subject: "FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                body: """
                    Playwright tests failed.

                    Environment: ${params.TEST_ENV}
                    Script: ${params.TEST_SCRIPT}
                    Browser: ${params.BROWSER}

                    Build: ${env.BUILD_URL}
                """
            )
        }
    }
}
