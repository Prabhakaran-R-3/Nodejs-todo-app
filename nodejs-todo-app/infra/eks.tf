module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  name            = "tetration-eks"
  version         = "1.29"
  subnets         = module.vpc.private_subnets
  vpc_id          = module.vpc.vpc_id

  node_groups = {
    mixed = {
      desired_capacity = 2
      max_capacity     = 3
      min_capacity     = 1
      instance_types   = ["t3.medium", "t3a.medium"]
      capacity_type    = "SPOT"
    }
  }

  enable_irsa = true
}