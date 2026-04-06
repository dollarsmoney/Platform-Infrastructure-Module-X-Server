variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "cluster_name" {
  description = "EKS Cluster Name"
  type        = string
  default     = "agrocd-eks-cluster"
}

variable "vpc_cidr" {
  description = "VPC CIDR block"
  type        = string
  default     = "10.0.0.0/16"
}

variable "microservices" {
  description = "List of microservices for ECR"
  type        = list(string)
  default = [
    "frontend",
    "api-gateway",
    "user-service",
    "product-service",
    "order-service",
    "payment-service"
  ]
}
