resource "aws_dynamodb_table" "todos" {
  name         = "Todos"
  hash_key     = "id"
  billing_mode = "PAY_PER_REQUEST"

  attribute {
    name = "id"
    type = "S"
  }
}