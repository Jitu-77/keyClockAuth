Docker commands 
docker stop $(docker ps -q) -->Stop all containers
docker rm $(docker ps -aq) --->Delete all old containers (important cleanup)
###############################
Run ONLY ONE <keycloak> container
docker run -d \
--name keycloak \
-p 8080:8080 \
-e KEYCLOAK_ADMIN=admin \
-e KEYCLOAK_ADMIN_PASSWORD=admin \
-v keycloak_data:/opt/keycloak/data \
quay.io/keycloak/keycloak:latest \
start-dev
OR
  docker run -d --name keycloak -p 8080:8080 -e KEYCLOAK_ADMIN=admin -e KEYCLOAK_ADMIN_PASSWORD=admin -v keycloak_data:/opt/keycloak/data quay.io/keycloak/keycloak:latest start-dev
###############################
docker ps ----> Verify
docker start keycloak
docker stop keycloak
| Action           | Command                 |
| ---------------- | ----------------------- |
| First time setup | `docker run ...`        |
| Start later      | `docker start keycloak` |
| Stop             | `docker stop keycloak`  |
Create relam 
create client 
authClient
1Ujeb4AQ0SQCZCUxJYv8mHefxVhTu8cl
Add users 