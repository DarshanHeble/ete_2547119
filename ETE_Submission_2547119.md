# End Trimester Examination – MCA523-5 DevOps (Set C2)
**Register No:** 2547119  
**GitHub Repository:** https://github.com/ArdenDiago/DevOps-MCA/tree/main/Exam/ete_2547119

---

## 1.a) Kubernetes Deployment & Management (Cats vs Dogs)

- **Deployment YAML:** `Exam/ete_2547119/task1a/deployment.yaml`
- **Service YAML:** `Exam/ete_2547119/task1a/service.yaml`

### Output of `kubectl get pods` and `kubectl get deployments`
```text
NAME                           READY   STATUS    RESTARTS   AGE   IP            NODE
cats-vs-dogs-646c6b6c9-d85pc   1/1     Running   0          13s   10.244.0.20   z2h-control-plane
cats-vs-dogs-646c6b6c9-ds5md   1/1     Running   0          30s   10.244.0.19   z2h-control-plane
cats-vs-dogs-646c6b6c9-rxx4s   1/1     Running   0          30s   10.244.0.18   z2h-control-plane
cats-vs-dogs-646c6b6c9-spdsl   1/1     Running   0          11s   10.244.0.21   z2h-control-plane

NAME           READY   UP-TO-DATE   AVAILABLE   AGE
cats-vs-dogs   4/4     4            4           63s
```

### Output of Scaling and Rollout Commands
```text
deployment.apps/cats-vs-dogs scaled
deployment "cats-vs-dogs" successfully rolled out
deployment.apps/cats-vs-dogs image updated
deployment "cats-vs-dogs" successfully rolled out
```

### Application Accessibility Verification
```text
HTTP/1.1 200 OK
Server: nginx/1.27.5
```
> **[Insert Screenshot: Application accessibility in browser / terminal]**

---

## 1.b) Kubernetes Jobs, Configs & Helm

- **Job YAML:** `Exam/ete_2547119/task1b/job.yaml`
- **CronJob YAML:** `Exam/ete_2547119/task1b/cronjob.yaml`
- **ConfigMap YAML:** `Exam/ete_2547119/task1b/configmap.yaml`
- **Secret YAML (placeholder credentials):** `Exam/ete_2547119/task1b/secret.yaml`
- **Helm Chart Directory:** `Exam/ete_2547119/task1b/cats-vs-dogs-chart/`

### Output of `kubectl get jobs` and `kubectl get cronjobs`
```text
NAME                    STATUS     COMPLETIONS   DURATION   AGE
cats-vs-dogs-init-job   Complete   1/1           5s         5s

NAME                   SCHEDULE      TIMEZONE   SUSPEND   ACTIVE   LAST SCHEDULE   AGE
cats-vs-dogs-cleanup   */5 * * * *   <none>     False     0        <none>          6s
```

### Output of `helm list` and `helm history`
```text
NAME                	NAMESPACE	REVISION	STATUS  	CHART             	APP VERSION
cats-vs-dogs-release	default  	2       	deployed	cats-vs-dogs-0.1.0	1.25

REVISION	STATUS    	CHART             	APP VERSION	DESCRIPTION
1       	superseded	cats-vs-dogs-0.1.0	1.25       	Install complete
2       	deployed  	cats-vs-dogs-0.1.0	1.25       	Upgrade complete
```

---

## 2.a) Automated CI/CD Pipeline

- **Pipeline YAML:** `Exam/ete_2547119/task2a/cats-vs-dogs-cicd.yml`
- **Docker Image & Tag:** `<DOCKERHUB_USERNAME>/cats-vs-dogs:<github.sha>` and `latest`

> **[Insert Screenshot: GitHub Actions pipeline execution]**  
> **[Insert Screenshot: Kubernetes deployment update evidence & application accessibility]**

---

## 2.b) Monitoring & Alerting (Prometheus, Alertmanager, Grafana)

- **Prometheus Configuration:** `Exam/ete_2547119/task2b/prometheus.yml`
- **Alert Rules:** `Exam/ete_2547119/task2b/alert-rules.yml`
- **Alertmanager Configuration:** `Exam/ete_2547119/task2b/alertmanager.yml`
- **Grafana Dashboard JSON:** `Exam/ete_2547119/task2b/grafana-dashboard.json`

> **[Insert Screenshot: Alert firing / notification evidence]**  
> **[Insert Screenshot: Grafana dashboard]**

### Brief Explanation of Observed Application Behaviour
When the application is scaled down to 0 replicas or experiences high CPU/memory load, Prometheus detects `up{job="cats-vs-dogs-app"} == 0` (or resource thresholds exceeded) and triggers the `CatsVsDogsUnavailable` / `HighPodCPUUsage` / `HighPodMemoryUsage` alert in Alertmanager, which notifies the operations webhook.

---

## 3) Node.js App with Git, GitHub Actions & Docker Compose

- **GitHub Repository Link:** https://github.com/ArdenDiago/DevOps-MCA/tree/main/Exam/ete_2547119/task3
- **Application Files:** `Exam/ete_2547119/task3/package.json`, `Exam/ete_2547119/task3/server.js`, `Exam/ete_2547119/task3/Dockerfile`, `Exam/ete_2547119/task3/docker-compose.yml`
- **GitHub Actions Workflow:** `Exam/ete_2547119/task3/.github/workflows/ci.yml`
- **Docker Hub Image Link:** `https://hub.docker.com/r/<DOCKERHUB_USERNAME>/ete-node-app`

### Running Containers (`docker compose ps`) & Endpoint Verification
```text
NAME           IMAGE       COMMAND                  SERVICE   STATUS         PORTS
ete-mongo-db   mongo:7     "docker-entrypoint.s…"   mongo     Up 4 seconds   0.0.0.0:27017->27017/tcp
ete-node-app   task3-web   "docker-entrypoint.s…"   web       Up 4 seconds   0.0.0.0:3000->3000/tcp
```
`curl -s http://localhost:3000` → `{"status":"running","app":"ETE Node.js + MongoDB App","mongoUri":"mongodb://mongo:27017/ete_db"}`

> **[Insert Screenshot: Successful GitHub Actions workflow]**  
> **[Insert Screenshot: Running containers using Docker Compose]**
