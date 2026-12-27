
pipeline {
    agent any

    tools {
        nodejs 'Node20'
    }

    options {
        timestamps()
        timeout(time: 60, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(
            numToKeepStr: '20'
        ))
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out NexBank automation project'
                checkout scm
            }
        }

        stage('Node Version') {
            steps {
                bat 'node --version'
                bat 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            script {
                archiveArtifacts(
                    artifacts: 'playwright-report/**, test-results/**',
                    allowEmptyArchive: true
                )

                publishHTML(target: [
                    reportName: 'NexBank Playwright Report',
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    keepAll: true,
                    alwaysLinkToLastBuild: true,
                    allowMissing: true
                ])
            }
        }

        success {
            echo 'NexBank automation tests PASSED!'
        }

        failure {
            echo 'NexBank automation tests FAILED!'
        }

        cleanup {
            echo 'Jenkins pipeline completed.'
        }
    }
}
