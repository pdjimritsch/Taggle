using Amazon.SQS;
using Amazon.SQS.Model;
using Amazon.CloudWatchLogs;
using Amazon.CloudWatchLogs.Serilog;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

public partial class SqsConsumer
{
    #region Members

    private readonly IAmazonSQS? _client;
    private readonly string? _queue;

    #endregion

    #region Constructors

    public SqsConsumer(IAmazonSQS? client, string? queue)
    {
        _client = client;
        _queue = queue;

        // Configure Serilog to write to CloudWatch Logs
        Log.Logger = new LoggerConfiguration()
            .MinimumLevel.Information()
            .WriteTo.Console() // Optional: for local debugging
            .WriteTo.AmazonCloudWatchLogs(
                logGroup: "MySqsApplicationLogs",
                logStreamPrefix: "Instance-",
                cloudWatchClient: new AmazonCloudWatchLogsClient()
            )
            .CreateLogger();

    }

    #endregion

    #region Functions

    public async Task<List<HydroMeter>> ReceiveMessagesAsync(int maxMessages)
    {
        List<HydroMeter> container = [];

        List<Message> messages = [];

        if (_client != null && !string.IsNullOrEmpty(_queue))
        {
            var response = await _client.ReceiveMessageAsync(new ReceiveMessageRequest 
            {
                MaxNumberOfMessages = maxMessages < 0 ? 0 : maxMessages,
                QueueUrl = _queue,
                WaitTimeSeconds = 10, /** enable long polling */
                MessageAttributeNames = { "All" }

            });

            messages = response.Messages;
        }

        foreach (message in messages)
        {
            HydroMeter? recording = default;

            try
            {
                if (!string.IsNullOrEmpty(message.Body))
                {
                    recording = JsonSerializer.Deserialize<HydroMeter>(message.Body);
                }
            }
            catch (Exception violation)
            {
                recording = default;

                Log.Error(violation, $"Processing SQS error from body: {message.Body}");
            }

            if (recording != null) container.Add(recording);
        }

        await Task.FromResult(container);
    }

    #endregion

}