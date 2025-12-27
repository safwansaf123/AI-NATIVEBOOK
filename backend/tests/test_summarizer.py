import json
from unittest.mock import patch
from ai_summarizer.main import lambda_handler

@patch('ai_summarizer.main.get_ai_model_client')
def test_lambda_handler_success(mock_get_ai_model_client):
    # Mock the AI client to return a predictable summary
    mock_ai_client_instance = mock_get_ai_model_client.return_value
    mock_ai_client_instance.summarize.return_value = "Mocked AI summary."

    mock_event = {
        "pathParameters": {
            "chapterId": "test-chapter-1"
        }
    }
    context = {} # Mock context

    response = lambda_handler(mock_event, context)
    body = json.loads(response['body'])

    assert response['statusCode'] == 200
    assert response['headers']['Content-Type'] == 'application/json'
    assert body['id'] == "summary-test-chapter-1"
    assert body['chapter_id'] == "test-chapter-1"
    assert body['summary_text'] == "Mocked AI summary."
    assert 'generated_at' in body
    assert body['version'] == 1
    mock_ai_client_instance.summarize.assert_called_once()

def test_lambda_handler_missing_chapter_id():
    mock_event = {} # No pathParameters
    context = {}

    response = lambda_handler(mock_event, context)
    body = json.loads(response['body'])

    assert response['statusCode'] == 400
    assert body['error'] == "chapterId is required"

@patch('ai_summarizer.main.get_ai_model_client')
def test_lambda_handler_summarization_error(mock_get_ai_model_client):
    # Mock the AI client to raise an exception
    mock_ai_client_instance = mock_get_ai_model_client.return_value
    mock_ai_client_instance.summarize.side_effect = Exception("AI model error")

    mock_event = {
        "pathParameters": {
            "chapterId": "error-chapter"
        }
    }
    context = {}

    response = lambda_handler(mock_event, context)
    body = json.loads(response['body'])

    assert response['statusCode'] == 500
    assert body['error'] == "Failed to generate summary"
