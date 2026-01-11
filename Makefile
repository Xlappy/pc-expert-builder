.PHONY: all install run build clean db-init server

# Default target
all: install db-init build

# Install dependencies if node_modules is missing
install:
	@if [ ! -d "node_modules" ]; then \
		echo "[INFO] node_modules not found. Installing..."; \
		npm install; \
	fi

# Initialize the SQLite database
db-init:
	@echo "[INFO] Initializing database..."
	npm run db:init

# Main run command: install -> db-init -> run dev
run: install db-init
	@echo "[INFO] Launching the application..."
	npm run dev

# Run the backend server
server: install db-init
	@echo "[INFO] Launching the backend server..."
	npm run server

# Build the project
build: install
	npm run build

# Clean up build artifacts and node_modules
clean:
	rm -rf dist node_modules data/hardware.db
