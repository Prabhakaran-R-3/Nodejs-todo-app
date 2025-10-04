# Node.js Todo App

## Overview

A Node.js REST API for managing todo items, ready for production use.  
Includes structured logging, Prometheus metrics, Kubernetes deployment, and AWS integration.

---

## Project Structure

```
nodejs-todo-app
├── src
│   ├── controllers/
│   ├── db/
│   ├── routes/
│   ├── utils/
│   ├── metrics.js
│   ├── index.js
│   └── server.js
├── charts/                # Helm chart for Kubernetes
├── infra/                 # Terraform for AWS resources
├── tests/
├── Dockerfile
├── Jenkinsfile
├── package.json
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```sh
git clone https://github.com/Prabhakaran-R-3/Nodejs-todo-app.git
cd Nodejs-todo-app
```

### 2. Run locally

```sh
npm install
npm start
```

### 3. Run tests

```sh
npm test
```

### 4. Build Docker image

```sh
docker build -t prabhakaranr3/nodejs-todo-app .
```

### 5. Run Docker container

```sh
docker run -p 3000:3000 prabhakaranr3/nodejs-todo-app
```

### 6. Deploy with Helm

```sh
helm upgrade --install nodejs-todo-app ./charts \
  --namespace default \
  --set image.repository=prabhakaranr3/nodejs-todo-app \
  --set image.tag=<your-image-tag>
```

---

## Kubernetes Deployment

### Deploy with Helm

```sh
helm upgrade --install nodejs-todo-app ./charts \
  --namespace default \
  --set image.repository=<your-registry>/nodejs-todo-app \
  --set image.tag=<your-image-tag>
```

### Environment Variables

- The app uses environment variables for configuration.
- The Git commit SHA is injected as `GIT_SHA` for traceability.

---

## AWS Infrastructure

- Use Terraform in the `infra/` folder to create AWS resources (VPC, EKS, DynamoDB, etc.).
- Example:

```sh
cd infra
terraform init
terraform apply -var="db_password=<your-db-password>"
```

---

## API Endpoints

- `GET /healthz` — Health check, returns service status and commit SHA.
- `GET /api/v1/todos` — List all todos.
- `POST /api/v1/todos` — Create a new todo.

---

## Logging

- All HTTP requests are logged in **JSON format** to stdout.
- These logs can be collected by tools like CloudWatch or EFK (Elasticsearch, Fluentd, Kibana) in Kubernetes.

---

## Metrics

- The app exposes a `/metrics` endpoint for Prometheus.
- Standard Node.js metrics (CPU, memory, etc.) are collected automatically.

#### Prometheus Operator

If you use the Prometheus Operator, add a `ServiceMonitor` to scrape the `/metrics` endpoint:

```yaml
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: nodejs-todo-app
  labels:
    release: prometheus
spec:
  selector:
    matchLabels:
      app: nodejs-todo-app
  endpoints:
    - port: http
      path: /metrics
      interval: 30s
```

---

## Security Measures & Threat Model

### Security Measures

- **IAM Roles for Service Accounts (IRSA):**  
  The application uses AWS IRSA to grant pods only the permissions they need, following the principle of least privilege.
- **Secrets Management:**  
  Sensitive data (like database passwords) is stored in AWS SSM Parameter Store, not in code or environment files.
- **No Hardcoded Secrets:**  
  All secrets are injected at runtime via environment variables or SSM, never hardcoded.
- **Network Policies:**  
  Kubernetes network policies restrict which pods and services can communicate, reducing the attack surface.
- **Pod Security:**  
  Containers run as non-root users and drop all Linux capabilities not required by the app.
- **Resource Limits:**  
  CPU and memory limits are set to prevent resource exhaustion attacks.
- **Logging:**  
  All requests are logged in JSON format for auditability and incident response.
- **Dependency Management:**  
  Dependencies are regularly updated and scanned for vulnerabilities.
- **HTTPS/TLS:**  
  All external traffic should be routed through a secure ingress controller with TLS enabled.
- **RBAC:**  
  Kubernetes Role-Based Access Control (RBAC) is used to limit user and service permissions.

---

### Threat Model

- **External Attackers:**  
  May try to exploit public endpoints, inject malicious requests, or brute-force authentication.
- **Insider Threats:**  
  Limited by RBAC, IRSA, and audit logging.
- **Compromised Pod:**  
  If a pod is compromised, network policies and least-privilege IAM roles limit lateral movement and access to sensitive data.
- **Data Exfiltration:**  
  Secrets are never stored in code or images, and access to SSM is tightly controlled.
- **Denial of Service (DoS):**  
  Resource limits and autoscaling help mitigate DoS attacks.
- **Supply Chain Risks:**  
  Dependencies are scanned for vulnerabilities and only trusted images are used.

---

**Summary:**  
This application follows cloud-native security best practices, including least privilege, strong secrets management, network segmentation, and audit logging. Regular reviews and updates are recommended to address new threats.

---

## Trade-offs & Improvements

- **SSM Parameter Store is simple, but AWS Secrets Manager is more advanced:**  
  SSM is cost-effective and easy to use, but Secrets Manager offers automatic rotation and better auditing.
- **Logging to stdout is cloud-native; for advanced search, use EFK or a managed log platform:**  
  Stdout logging is simple and works well with Kubernetes, but for complex queries, alerting, or retention, consider integrating with EFK, Loki, or a SaaS log provider.
- **Metrics are basic:**  
  Only default Node.js metrics are exposed. For deeper observability, add custom application metrics (e.g., request latency, error rates).
- **No authentication or authorization on API endpoints:**  
  The current API is open. For production, add JWT or OAuth2 authentication and role-based access control.
- **No end-to-end or integration tests:**  
  Only unit tests are included. Add integration and E2E tests for better coverage.
- **No cost monitoring:**  
  Add cost monitoring and alerting for cloud resources to avoid unexpected bills.
- **No multi-region or high-availability setup:**  
  The current setup is single-region. For higher availability, deploy across multiple regions or availability zones.
- **No DDoS protection:**  
  Consider using AWS Shield or a WAF for additional protection against DDoS attacks.
- **No infrastructure as code testing:**  
  Add tools like `terratest` or `checkov` to test and validate Terraform code.

---

## Contact

For questions, open an issue or contact the maintainers.

---

## License

MIT License