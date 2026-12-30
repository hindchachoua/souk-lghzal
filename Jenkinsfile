pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timestamps()
    }

    environment {
        SONAR_HOST_URL = 'http://127.0.0.1:9000'
    }

    stages {

        stage('Checkout Git') {
            steps {
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                bat 'node --version'
                bat 'npm.cmd --version'
                bat 'docker --version'
                bat 'docker compose version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm.cmd ci --legacy-peer-deps'
            }
        }

        stage('Build React') {
            steps {
                bat 'npm.cmd run build'
            }
        }

    stage('Unit Tests') {
        steps {
            bat 'npm.cmd test -- --watchAll=false --runInBand --testMatch="**/src/**/*.{spec,test}.{js,jsx,ts,tsx}" --coverage'
        }
    }

        stage('SonarQube Analysis') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'sonar-token',
                        variable: 'SONAR_TOKEN'
                    )
                ]) {
                    bat '''
                        @echo off
                        npx.cmd --yes @sonar/scan -Dsonar.qualitygate.wait=true -Dsonar.qualitygate.timeout=300
                    '''
                }
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker compose build'
            }
        }

        stage('Deploy') {
            steps {
                bat 'docker compose up -d'
                bat 'docker compose ps'
            }
        }

        stage('Verify Deployment') {
            steps {
                retry(5) {
                    sleep 3
                    bat 'curl.exe --fail --silent --show-error http://127.0.0.1:8081/ -o NUL'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'coverage/lcov.info',
                             allowEmptyArchive: true
        }

        success {
            echo 'Pipeline completed successfully'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}