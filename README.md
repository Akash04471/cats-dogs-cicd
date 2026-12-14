# Cats vs Dogs CI/CD & Monitoring (Question 2a)

Automated CI/CD pipeline for the **Cats vs Dogs** web application using **GitHub Actions**, **Docker Hub**, and **Kubernetes** (`minikube`).

## Pipeline Stages (`.github/workflows/ci-cd.yml`)
1. **Trigger**: Runs automatically on every `push` to `main`.
2. **Build (`build`)**: Installs dependencies, runs `npm run build`, and builds the Docker image.
3. **Test (`test`)**: Runs automated HTTP endpoint tests (`npm test`).
4. **Publish (`publish`)**: Logs into Docker Hub and pushes `<username>/cats-dogs-app:<sha>` and `:latest`.
5. **Deploy (`deploy`)**: Applies `k8s/deployment.yaml` and `k8s/service.yaml`, updates `deployment/cats-dogs-app` to the new image tag, and verifies rollout status.

## Required GitHub Repository Secrets
Add these under **Settings → Secrets and variables → Actions**:
- `DOCKERHUB_USERNAME`: Your Docker Hub username (e.g., `akash04471`)
- `DOCKERHUB_TOKEN`: Your Docker Hub access token
- `KUBECONFIG`: Base64-encoded kubeconfig for a remote cluster (or switch the `deploy` job to `runs-on: self-hosted` to deploy directly to your local `minikube` cluster).

## Monitoring & Alerts
- `k8s/deployment.yaml` configures `livenessProbe` and `readinessProbe` on `GET /health`.
- `k8s/prometheus-alert.yaml` defines `PrometheusRule` alerts (`CatsDogsAppDown` and `CatsDogsHighRestartRate`).

