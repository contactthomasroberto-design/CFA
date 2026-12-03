CFA.reading({
  n: 11, topic: 'quant', title: 'Introduction to Big Data Techniques',
  modules: [
    {
      id: '11.1', title: 'Introduction to Fintech', pages: [134, 139],
      los: [
        '**11.a** Describe aspects of fintech relevant to gathering and analyzing financial data.',
        '**11.b** Describe Big Data, artificial intelligence and machine learning.',
        '**11.c** Describe applications of Big Data and data science to investment management.'
      ],
      notes: String.raw`
## Fintech

**Fintech** = technological developments applied to financial services, and the firms that build them. Two areas matter most for analysts:
- handling very **large datasets** from many sources and in many forms;
- **tools to analyze them**, such as artificial intelligence.

## Big Data

All potentially useful information generated in the economy — traditional sources (market prices, company reports, government statistics) **plus alternative data**:
- **Individuals**: social media posts, online reviews, emails, website visits.
- **Businesses**: bank records, retail scanner data — called **corporate exhaust**.
- **Sensors**: RFID chips, smartphones, smart buildings — the **Internet of Things**.

The three Vs:
- **Volume** — from megabytes/gigabytes to terabytes (1,000 GB) and petabytes (1,000 TB).
- **Velocity** — how fast data arrive. Real-time feeds have **low latency**; periodic or lagged data have **high latency**.
- **Variety** — degree of structure: **structured** (spreadsheets, databases), **semi-structured** (photos, web page code), **unstructured** (video).

## Data science

Extracting information from Big Data. **Processing** steps:
- **Capture** — collect data and convert it into usable form.
- **Curation** — ensure quality: fix bad or missing data.
- **Storage** — archive and access.
- **Search** — find the needed information in stored data.
- **Transfer** — move data from source/storage to where it is needed.

**Visualization**: charts for structured data; **word clouds** (frequency of words) and **mind maps** (logical links between concepts) for less structured data.

Challenges: data quality (outliers, bad/missing data, **sampling bias**), sufficient and appropriate volume, and the heavy processing needed for qualitative/unstructured data.

## AI and machine learning

**Artificial intelligence** — computer systems programmed to simulate human cognition. **Neural networks** process information in a way loosely modeled on the brain.

**Machine learning (ML)** — an algorithm receives input data (with **no assumptions about their probability distribution**), possibly with target outputs, and **learns by itself** to model the outputs or to detect patterns.

- Needs vast data. Typical split: **training** set (find relationships) → **validation** set (refine the model) → **test** set (measure predictive ability on new data).
- **Supervised learning** — inputs and outputs are **labeled**; the machine learns to predict outputs from inputs, then applies the model to new data.
- **Unsupervised learning** — inputs are **not labeled**; the machine describes the structure of the data (e.g. finds clusters).
- **Deep learning** — layers of neural networks, from simple to complex patterns; supervised or unsupervised; used for image and speech recognition.

Pitfalls:
- **Overfitting** — model too complex: learns the training data too exactly, treats **noise as signal**, finds spurious patterns; predicts poorly out of sample.
- **Underfitting** — model too simple: misses real patterns, treats **signal as noise**.
- **Black box** — results may rest on relationships that are hard to explain.

## Applications in investment management

- **Text analytics** — analyzing unstructured text or voice data (e.g. word frequencies) to partly automate tasks such as reviewing regulatory filings.
- **Natural language processing (NLP)** — computers interpreting human language: speech recognition, translation; e.g. scanning employee communications for compliance, or detecting subtle sentiment shifts across thousands of research reports.
- **Risk governance** — stress tests and scenario analysis need large quantitative and qualitative datasets; ML helps model risk and monitor exposures in real time.
- **Algorithmic trading** — computerized trading based on predetermined rules: optimal execution using real-time price/volume data, splitting large orders across venues, and **high-frequency trading** exploiting intraday mispricings.
`,
      recall: [
        'Fintech = technology applied to financial services; large datasets + tools to analyze them',
        'Big Data sources: traditional + alternative (individuals, corporate exhaust, Internet of Things)',
        'Three Vs: volume (TB, PB), velocity (latency), variety (structured, semi-structured, unstructured)',
        'Data processing: capture, curation, storage, search, transfer; visualization incl. word clouds, mind maps',
        'AI simulates human cognition; neural networks',
        'ML: no distribution assumptions; training, validation, test sets',
        'Supervised (labeled) vs unsupervised (unlabeled) vs deep learning (layers of neural nets)',
        'Overfitting: too complex, noise as signal; underfitting: too simple, signal as noise; black box',
        'Applications: text analytics, NLP, risk governance, algorithmic trading (incl. HFT)'
      ],
      cards: String.raw`
Define fintech. :: Technological developments applied to the financial services industry, and the companies that develop them.
What is Big Data? :: All potentially useful information generated in the economy, from traditional and alternative (nontraditional) sources.
What is "corporate exhaust"? :: Data generated by businesses as a by-product of operations, e.g. bank records and retail scanner data.
What is the Internet of Things? :: The network of devices with embedded sensors (smartphones, smart buildings, RFID) that generate data.
Name the three Vs of Big Data. :: Volume, velocity, variety.
What does low latency mean? :: Data are communicated with little delay (e.g. real-time price feeds).
Give an example of structured, semi-structured and unstructured data. :: Structured: spreadsheet/database; semi-structured: photos, web page code; unstructured: video.
List the data processing methods of data science. :: Capture, curation, storage, search, transfer.
What is data curation? :: Ensuring data quality by correcting for bad or missing data.
Visualization tools for unstructured data? :: Word clouds (word frequency) and mind maps (logical relations among concepts).
Define artificial intelligence. :: Computer systems programmed to simulate human cognition (e.g. neural networks).
What is machine learning? :: Algorithms that learn, without human assistance and without distributional assumptions, to model outputs from inputs or detect patterns in data.
What are the three datasets in a typical ML process? :: Training set, validation set, test set.
Supervised vs unsupervised learning? :: Supervised: labeled inputs and outputs, learns to predict outputs. Unsupervised: unlabeled inputs, learns the structure of the data.
What is deep learning? :: Machine learning using multiple layers of neural networks, from simple to complex patterns (e.g. image and speech recognition).
What is overfitting? :: The model learns the data too exactly, treating noise as true parameters and finding spurious patterns — too complex.
What is underfitting? :: The model fails to capture real patterns, treating true parameters as noise — too simple.
What is the "black box" problem of machine learning? :: Results may be based on relationships that cannot be readily explained.
What is text analytics? :: Analysis of unstructured text or voice data, e.g. word and phrase frequencies, to automate tasks like reviewing filings.
What is natural language processing? :: Using computers and AI to interpret human language (speech recognition, translation, sentiment analysis).
What is algorithmic trading? :: Computerized trading based on predetermined rules, e.g. optimal execution, splitting large orders, high-frequency trading.
why: Why does an overfitted model perform well in training but badly on the test set? :: It has memorized noise specific to the training data, which does not repeat in new data.
why: Why is unstructured data especially costly to use? :: It must be captured, cleaned and converted into an analyzable form before any model can use it, often requiring AI tools.
`,
      mcq: String.raw`
!Fintech is most accurately described as the:
+ application of technology to the financial services industry.
- use of cryptocurrencies for payments.
- regulation of financial technology firms.
? Fintech covers technology applied to financial services and the firms that develop it.

!Which development is most likely to be useful for analyzing Big Data?
+ Machine learning.
- The Internet of Things.
- Low latency.
? ML finds patterns in large datasets; IoT is a data source; latency is a characteristic.

Retail scanner data and bank records are examples of:
+ corporate exhaust.
- the Internet of Things.
- structured government statistics.
? Data businesses generate as a by-product.

A machine learning model fits its training data almost perfectly but predicts poorly on the test data. This is:
+ overfitting.
- underfitting.
- unsupervised learning.
? Too complex: noise treated as signal.

In supervised learning:
+ the input and output data are labeled.
- the input data are unlabeled and the algorithm describes their structure.
- no training dataset is needed.
? Labeled data let the algorithm learn to predict outputs.

Analyzing thousands of research reports to detect subtle changes in sentiment is an application of:
+ natural language processing.
- algorithmic trading.
- data curation.
? NLP interprets human language.

Video is an example of which type of data?
+ Unstructured.
- Semi-structured.
- Structured.
? Spreadsheets are structured; photos and web code semi-structured; video unstructured.
`
    }
  ]
});
