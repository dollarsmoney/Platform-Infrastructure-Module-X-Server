resource "aws_ecr_repository" "microservices" {
  for_each             = toset(var.microservices)
  name                 = "agrocd/${each.value}"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Project = "AgroCD"
  }
}
