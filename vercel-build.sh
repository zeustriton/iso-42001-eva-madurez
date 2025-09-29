#!/bin/bash

# Script de construcción para Vercel
echo "Iniciando construcción..."

# Generar cliente Prisma
npm run db:generate

# Construir la aplicación
npm run build

echo "Construcción completada"