# Running Docker

    To keep things simple in Windows and Mac OS, install docker desktop. 

    Docker desktop NEEDS to be running (docker daemon ) if we want to run docker commands in the terminal.

    The reason is docker runs in Linux - not on the Mac. Docker Desktop is the interface between the VM that runs docker and the Mac. 
    It also does a lot of magic with networking that is otherwise difficult to do.

# About Docker 

    Docker containers are designed to be isolated from each other and the host environment.

    Inside their isolated environment, containers can open any port.

    By default, these internal ports are not connected to any ports on the host.

    This makes them inaccessible from your computer/network.

    To make them accessible we need to publish the port ( -p or --publish )

    It maps a port from our host machine to a port in the container:

        docker run -it -p [host-port]:[container-port] [image-name]

    Container ids are long strings 3e1da2944b28b5b1027d211ac21cebe4fc3ddec34504634b69db237d60252610 but docker is smart enough to choose the correct id if we provide a few starting characters so in this case 3e1da would be enough to id that container.

    All the container settings need to be set during the creation of the container, either by using the create or run commands.

    Docker will not re-launch a container by default ( VM reboot ). Once it stops it will remain stopped. For a web server we want it to start automatically and restart it on failure. For that we need to set the restart policy:

        on-failure[:max-retries]
            - only on error, can't detect all failures - if the main process is still running this will not trigger
        always
            - container should always be restarted unless we stop it manually, then it only starts again on the next launch of Docker Deamon or if we start it manually.
        unless-stopped
            - similar to above but it wont start again even in the next launch of docker deamon

    We use these flags when starting a new container - examples in Docker Commands section - restart policy

    In Docker commands, using an equals sign (=) in a flag (e.g., --key=value) serves as a explicit separator between an argument name (the flag) and its value. 
    It is used to assign values to configurations, labels, environment variables, or build arguments.

        Example:

            docker update --restart unless-stopped [container-id / container-name] is the same as docker update --restart=unless-stopped [container-id / container-name]

    Docker containers don’t magically run services — they run whatever process we tell them to.

        examples:

            docker run -it -p 3000:80 nginx

                This starts the default NGINX process
                Nginx runs in the foreground (daemon off;)
                It binds to port 80 inside the container

            docker run -it -p 3000:80 nginx bash

                Instead of starting nginx we start bash
                No web server is running
                Nothing is listening on port 80
                Docker still maps the port, but there's no process behind it
                We need to start nginx manually

        To avoid this we start the container and then use exec to run bash. This can be used by either running the container in detached mode ( -d ), so the shell is free, or
        by using a different terminal window.

        By default, Docker connects the container's stdout/stderr to our terminal when we run it in the foreground. To hide the output, the simplest way is to run the container in detached mode [-d].
        However, Docker is still collecting the logs. We can view them later with docker logs -f [container-id]



# Docker commands

    Create a container

        docker container create -it [image-name]

    Run a container

        docker run -it -p [host-port]:[container-port] [image-name]

        docker run ... is a shorthand for docker container create ... and docker container start ... 

    List running containers

        docker ps

    Stop a container

        docker stop [CONTAINER_ID or NAME]

    Start an existing container 

        docker start [CONTAINER_ID or NAME]

    Delete a container

        A container needs be stopped first before we can remove it.

        docker rm [CONTAINER_ID or NAME]

        To delete multiple we can use command substitution - $()

            docker rm $(docker container ls -aq)

    Delete a container automatically

        Use --rm flag when running the container. Will deleted once the container stops.

            docker run -it --rm ubuntu

    Running a container in the background

        A container is only kept alive as long as its main process is running.
        For a container to run on the background it needs a main process.
        This main process needs to keep running or the container will stop.

        docker run -d -p [host-port]:[container-port] [image-name]

    Setting a container restart policy 

        --restart [restart policy]

        New container

            docker run -d --restart unless-stopped [image-name]

        Existing containeer

            docker [container] update --restart unless-stopped [container-id / container-name]

            Updating the restart policy on a stopped container will not start it again. We need to do it manually.
    
    To show logs

        docker logs [container_id or name]

    How to launch programs in containers

        Most images specify a program that will be launched by default

            Example: ubuntu image starts bash
        
        To change default we can specify the command:

            docker container run [options] [image] [command]

        If a container is running, we can launch additional programs

            docker container exec [options] [container_id or name] [command]

            Example, we start an nginx container but we want to install php as well

            First we start the nginx container

                docker run -it --name my-server nginx

            Then in another terminal we run

                docker container exec my-server apt install php

            Then we can go back to the first terminal and php will be installed in that container.

    Commands

        run - docker [container] run ...

            -t: attach a terminal to the container.
            -i: interactive. Accepts user input from terminal.
            -p: map host to container port [host:container]
            --name: set the container name
            -d or --detach: detached mode
            -f: force
            --rm: automatically delete the container once it stops

        ls - docker container ls ...

            -a: lists all containers. Not just active ones.
            -s: shows container size 
            -q: (quiet) shows ids only

        stats - docker container stats

        inspect - docker [container] inspect [name]

        rename - docker container rename [current_name] [new_name]

    Volumes

        Mapping 

            [path/in/host/machine] : [path/inside/container]

            The colon (:) in Docker volume mappings defines a bind mount — it tells Docker to mount a file or directory from your host into the container.

            example:

                ./default.conf:/etc/nginx/conf.d/default.conf

                Does:

                Mount the local file default.conf into the container at /etc/nginx/conf.d/default.conf, overwriting whatever’s there.

    Info

        To display info about the client and server running on the host

        docker info 


# Useful containers

    Running a webserver ( NGINX )

        docker run -it -p 8888:80 nginx

        detached mode

            docker run -d -p 8888:80 nginx

        In detached mode we can run programs in that container

            docker container exec [options] [container_id or name] [program]

        running bash

            docker container exec -it my_container bash

        installing programs while running bash

            apt update 

            apt install [program]

# Manage Files within a Container

    How are files stored in a container

        All files are stored directly in the container. They are stored in the writable layer of the container.

            For example we spin an ubuntu container and then run apt update / upgrade. The package data is downloaded and is written into the writable layer of the container. 

        This allows the images to be read-only. If you delete the container, all the data is lost but the image can still
        be used to create a new container.

  ## Copying files into / out of a container

        docker cp

        copy into a container

            docker cp [host-file/folder] [container-name/id]:[container-directory]

                example 1 - updating the index.html in nginx container

                    docker cp host/path/to/index.html [container name/id]:/usr/share/nginx/html/

                example 2 - copy current folder to a new folder in the container

                    docker cp . [container-name/id]:/new-folder
                
                example 3 - copy the contents of a folder to a folder in the container

                    docker cp /path/to/folder/. [container-name/id]:/path/in/container

                    if we omit . the entire source directory will be copied to the directory in the container. In this case [folder] would be copied into [container] and not its contents. 

        copy data from a container into the host

            docker cp [container-name/id]:[container-directory] [host-file/folder]
        
        The docker cp command works even when the container is not running.



  ## Bind mounts
    
    Maps a directory inside the container to a directory on the host's local file system.

    Enable the container to use the host's filesystem

    ATTENTION: 
    
    We can bind a host folder to any folder in the container, even ones that would lead to the container failing - /etc for example 

    Docker mounts our host folder on top of that path inside the container. The original files are still in the image layer, but:

        - they’re inaccessible while the mount exists
        
        - they come back if the container is recreated without the mount
    
    We cannot remove or edit the bind mount. Bind mounts are fixed at container creation time. So we need to recreate the container with different options.

    By default bind mounts allow the container to write into them, meaning that if we run rm filename in the container, it is gone from the host.

    Defining a bind mount

        Example 1

            --mount type=bind,source=[host-path],destination=[container-path]

                host path: /home/hugo/workspace/projects/repo/projects/docker

                container path: /usr/share/nginx/html

                entire command ( without port ):
                
                    docker run -it --mount type=bind,source=/home/hugo/workspace/projects/repo/projects/docker/bind,destination=/usr/share/nginx/html nginx bash

                we can use shell expansion to simplify it by using "$(pwd)" for the source - $() -> command substitution - replaces the command, in this case pwd, with its output - "" are used to include any white spaces

                    docker run -it --mount type=bind,source="$(pwd)",destination=/usr/share/nginx/html nginx bash

        Example 2 - using -v / --volume

            We need to us an absolute path to the local directory. if we use just . (current directory), -v will understand it as a volume mount
            If the directory does not exist on the host, -v will create it

                ... -v [host-path]:[container-path] ...

                    docker run -it -v "$(pwd)":/app python bash

        Defining Read Only bind mount

            using -v - add :ro 

                ... -v [host path]:[container path]:ro

            using --mount - add readonly

                ... --mount type=bind,source=[host-path],destination=[container-path],readonly


  ## Volumes

# Copy vs Bind Mount

    docker cp

        Everything is in the container's writable layer
        Optimised by Docker for speed
        Prefered in prod
        Any updates need to be copied manually ( more explicit )

    bind mount

        very convenient during development
        changes made in the host are automatically visible in the container
        In prod creates a minor overhead - Docker needs to query the host for changes on any access.

# Dockerfile

    Default name - Dockerfile

    Consists of multiple instructions:

        FROM [base image] or [scratch] (We need to copy all files the OS requires) 
        
        LABEL [name=my-image] (metadata multiple can be added - they will be added to the image list that can be shown with docker image -ls)

        COPY [source-path] [destination-path] (copy files and directories from source into the fylesystem of the image)

            We can have multiple COPY entries. It might be useful to separate them into files that do not change ( so Docker caches them) and files that keep being updated (like application code)

                Ex:

                ...
                COPY composer.json composer.lock ./ # we need / to tell Docker that that is a folder since we had files before
                RUN composer install # or composer update depending on which composer file we want to use (lock or json)
                COPY . . # copy the all files BUT the important benefit isn't avoiding the duplicate copy. It's keeping expensive   dependency installation in a cacheable layer that isn't invalidated by source-code changes.
                ...

        ADD [source-path] [destination-path] 

            Similar to COPY, with additional features:
                
                Fetching data from remote urls

                Extract archives like gzip, tar, bzip2 (but not zip) automatically

            Both ADD and COPY add a new layer to our image

        CMD (specifies the default command to execute when the container starts. Only the last CMD will take effect. If none, Docker uses the CMD from the parent image)

            Syntax:

                Exec form
                    
                    CMD ["executable", "param1", "param2"]

                Shell form (if we need a shell - running ls or any other commands - some overhead)

                    CMD command param1 param2

        ENTRYPOINT - (similar to CMD, defines the default application that executes when the container starts. However, ENTRYPOINT parameters are not overridden by the CLI argumants from docker run)

            Using the dockerfiles/php-example
                CMD ["php", "./test.php"] - When we run: docker run -it --rm --name run-app php-app - we get the echo output but if we change docker run to: docker run -it --rm --name run-app php-app bash
                It will run bash instead.

            If we replace CMD with ENTRYPOINT we cannot override it. Useful for standalone applications. 
                WE can set the entry point to php only so ENTRYPOINT ["php"] and then pass parameters when running the container - docker run -it --rm --name run-app php-app -v - this shows php version

        We can use both ENTRYPOINT and CMD. ENTRYPOINT will the the application and CMD the parameters

            ...
            ENTRYPOINT ["php"]
            CMD ["-v"]

        EXPOSE - (serves as a documentation for the ports the container will be using. does not automatically publish ports - usually) 

            EXPOSE [PORT]
            EXPOSE [PORT]/[PROTOCOL]

                Ex:

                    EXPOSE 80/tcp

            Automatically publishing ports

                Using the -P flag (not -p) with docker run (no manual port mapping - 80:80 for ex.) will publish all ports specified through EXPOSE instructions to random ports on the host machine (usually higher range like 55000). You can find the host port by running docker container ls in a different terminal.

        RUN - (executes commands inside our Docker image layers during the build process)

            Useful for condiguration tasks like installing packages, creating folders, modifying files
            Each RUN command creates a new layer to the image

            RUN [command]
                Multiple commands can be chained with &&
                This also reduces the number of layers and thus the final image size

            IMPORTANT

                A RUN commmand cannot access user input - so if we are installing a package and it has interactive prompts we cannot type y. This requires changing how packages are installed, usually with -y

        WORKDIR - (sets the working directory for the following instructions: ADD, COPY, CMD, RUN, ... - If the directory does not exist, WORKDIR will create it)

            WORKDIR [path]

                Ex:

                    WORKDIR /app

    Build the custom image

        docker build -t [app-tag] (this allows us to use the defined app-tag when running docker commands instead of depending on whatever image id is created from the build ) [build-context-path] (should be our application folder where Dockerfile is)
            
            Warning: the entire contents of the specified build context directory are sent to the Docker Engine

    Build and Run in 1 command

        docker build -t my-app . && docker run -it --rm my-app
    
   ## Build
    
    run docker build [build-context-path] (usually . if we run from the app folder)
    during the build process, the entire contents of the specified build context directory are sent to the Docker Engine




# .dockerignore

    Similar to .gitignore
    Root of the application

    Wild card * patterns

        data* - excludes all files and folders that start with "data" in the root directory
        *data - excludes all files and folders that end with "data" in the root directory
        **/data - excludes all files and folders that named "data" in any subdirectory

# Docker compose

    Docker Compose file is a declarative replacement for manual terminal commands. Instead of typing out long, error-prone docker run commands every time we start our project, we write the configuration once in a YAML file and launch everything with a single command.

    One docker-compose.yml file can define and manage multiple containers.

    Think of Docker Compose as the orchestrator, not as the container itself.

    For example, when you run:

        docker compose up -d
    
    Docker Compose reads your configuration and creates the containers defined under services.

  ## Distinction

    Dockerfile: Defines how to build a single Docker image.
    Docker Compose (compose.yml): Defines how multiple services (containers) work together.


# Development <=> Production

    The main difference is where the application files come from.

    In development, you typically mount your local source code into the container. In production, the application code is already packaged inside the Docker image.

    Let's compare them.

    1. Development
        
        Your local machine contains the source code.

        Your Compose file might look like:

            services:

            app:
                build: ./app
                volumes:
                - ./app:/app
                - sqlite_data:/app/data
            
            Here:

                ./app:/app mounts your local application directory into the container.

            Changes you make locally are immediately visible inside the container.

            You can use tools such as Air to automatically rebuild/restart your Go application.

            SQLite data is stored separately in a persistent volume.

            This is convenient for development.

    2. Production
    
        Your application has already been compiled and packaged into an image.

        Your Compose file becomes:

            services:
                app:
                    image: my-go-app:1.0
                    volumes:
                    - sqlite_data:/app/data // assign the volume to the application
            volumes:
                sqlite_data:
    
            Notice what's missing?
                - ./app:/app
    
    
        You no longer need that mount because your compiled application is already inside the image.

        The only volume you retain is the SQLite data volume.

    3. Side-by-side comparison
    
                        Development                     Production

    Application code    Local directory                 Docker image

    Dockerfile          Used to build                   Not needed on host

    Source mounting     Yes, commonly                   No

    Go compiler         Development/build environment   Not required at runtime

    SQLite volume       Yes                             Yes

    Container           Go application                  Go application

    
    
    4. What about Nginx and the frontend?
    
        The same principle applies.

        In development, you might have:

            nginx:
                image: nginx:alpine
                volumes:
                    - ./app/public:/var/www/html:ro
    
    In production, you have two choices:

    Option A: Package the frontend into a custom Nginx image using COPY.

        FROM nginx:alpine

        COPY public/ /var/www/html/
        COPY nginx.conf /etc/nginx/nginx.conf

    Option B: Keep the frontend files on the production host and mount them.

        I prefer Option A for a fully self-contained deployment.

    5. The architecture you're aiming for
    
        Development
        
            Local source code -> Volume mount -> Go container

        Production

            Compiled application -> Docker image -> Go container

    One final distinction: 
    
        Volumes aren't exclusively a development feature. They're also used in production for persistent data, uploaded files, certificates and other runtime data.

    The rule of thumb is:

    Application code belongs in the image.

    Persistent application data belongs in volumes.

    Development source code can be mounted for convenience.

    That's the fundamental difference.


# Common errors

    Permission denied (error 13)

        Your user doesn’t have permission to access the Docker daemon (i.e. to run Docker commands).

            This usually happens because:

                You're trying to run Docker without root privileges

                You're not in the docker group
        
        OR

        Docker cannot access a file or folder on your host system (likely in your bind mount).

        This is often due to file permissions, especially on Linux or WSL2.


    Error response from daemon: cannot start/stop container: xxxxxx: permission denied

        Check if AppArmor is the culprit.

            sudo aa-status

        sudo aa-remove-unknown allows us to stop the containers but the issue will return

        We can also disable/remove the application

            disable

                sudo systemctl disable apparmor.service --now
                sudo service apparmor teardown

            remove

                sudo apt-get purge --auto-remove apparmor

                sudo service docker restart

                docker system prune --all --volumes