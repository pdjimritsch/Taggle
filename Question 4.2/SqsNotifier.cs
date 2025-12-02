using Amazon.SQS;
using Amazon.SQS.Model;
using System.Threading.Tasks;

public partial class SqsNotifier
{
    #region Members

    private readonly IAmazonSQS? _client;
    private readonly string? _queue;

    #endregion

    #region Constructors

    public SqsNotifier(IAmazonSQS? client, string? queue)
    {
        _client = client;
        _queue = queue;
    }

    #endregion

    #region Functions

    /// <summary>
    /// Dispatches the message to the consumer endpoint
    /// </summary>
    /// <param name="messageBody"></param>
    public async Task<SendMessageResponse?> SendNotificationAsync(
        string messageBody, Dictionary<string, MessageAttributeValue> messageAttributes)
    {
        SendMessageResponse? response = null;

        if (_client !== null && !string.IsNullOrEmpty(_queue))
        {
            SendMessageRequest request = new()
            {
                DelaySeconds = 5,
                MessageBody = messageBody,
                MessageAttributes = messageAttributes,
                QueueUrl = _queue,

            }

            response = await _client.SendMessageAsync(request);
        }

        await Task.FromResult(response);
    }

    #endregion
}