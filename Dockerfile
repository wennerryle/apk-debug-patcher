FROM ubuntu:latest

WORKDIR /app

COPY run.sh .

RUN apt-get update \
    && apt-get install -y wget pkg-config libssl-dev openjdk-17-jre

RUN wget https://github.com/EFForg/apkeep/releases/download/0.18.0/apkeep-x86_64-unknown-linux-gnu -O /usr/local/bin/apkeep \
    && chmod +x /usr/local/bin/apkeep

RUN chmod +x run.sh
CMD ["sh", "./run.sh"]
