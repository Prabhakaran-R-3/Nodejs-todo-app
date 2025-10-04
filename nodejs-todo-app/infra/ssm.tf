resource "aws_ssm_parameter" "db_password" {
  name  = "/nodejs-app/db_secret"
  type  = "SecureString"
  value = "super-secret-password"
}