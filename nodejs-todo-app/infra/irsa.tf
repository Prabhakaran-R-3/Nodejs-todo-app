data "aws_iam_policy_document" "dynamodb_least_priv" {
  statement {
    actions   = ["dynamodb:PutItem", "dynamodb:GetItem", "dynamodb:Scan"]
    resources = [aws_dynamodb_table.todos.arn]
  }
}

resource "aws_iam_policy" "dynamodb_least_priv" {
  name   = "dynamodb-least-priv"
  policy = data.aws_iam_policy_document.dynamodb_least_priv.json
}

data "aws_iam_policy_document" "irsa_assume_role_policy" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]
    effect  = "Allow"
    principals {
      type        = "Federated"
      identifiers = [module.eks.oidc_provider_arn]
    }
    condition {
      test     = "StringEquals"
      variable = "${replace(module.eks.oidc_provider, "https://", "")}:sub"
      values   = ["system:serviceaccount:default:todo-irsa-sa"]
    }
  }
}

resource "aws_iam_role" "irsa_todo" {
  name = "irsa-todo"
  assume_role_policy = data.aws_iam_policy_document.irsa_assume_role_policy.json
}

resource "aws_iam_role_policy_attachment" "irsa_todo_attach" {
  role       = aws_iam_role.irsa_todo.name
  policy_arn = aws_iam_policy.dynamodb_least_priv.arn
}