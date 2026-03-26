import { BlogPost, AUTHOR } from '@/lib/types';

const initialPosts: BlogPost[] = [
  {
    slug: 'aws-lambda-optimization-guide',
    title: 'AWS Lambda Performance Optimization: A Deep Dive',
    excerpt: 'Master AWS Lambda performance with these battle-tested optimization techniques. Learn cold start mitigation, memory allocation strategies, and cost optimization patterns.',
    content: `
## Introduction

AWS Lambda has revolutionized how we build serverless applications. However, getting the best performance requires understanding its intricacies. In this guide, we'll explore advanced optimization techniques that can significantly improve your Lambda functions' performance and reduce costs.

## Understanding Cold Starts

Cold starts occur when Lambda needs to initialize a new execution environment. This happens when:
- Your function is invoked for the first time
- Lambda needs to scale out to handle concurrent requests
- The function hasn't been invoked for some time (typically 5-30 minutes)

### Mitigating Cold Starts

1. **Provisioned Concurrency**: Keep functions warm with provisioned concurrency
2. **SnapStart**: For Java functions, SnapStart can reduce cold start times by up to 90%
3. **Initialization Code**: Move heavy imports outside the handler

## Memory Allocation Strategy

More memory means more CPU, and often lower execution time at similar cost. Here's what our testing revealed:

| Memory (MB) | Avg Duration | Avg Cost |
|-------------|--------------|----------|
| 128         | 450ms        | $0.000023 |
| 256         | 280ms        | $0.000025 |
| 512         | 180ms        | $0.000031 |
| 1024        | 120ms        | $0.000042 |

## Code Example: Optimized Handler

\`\`\`typescript
// Bad: Heavy initialization on every request
export const handler = async (event) => {
  const db = new DatabaseClient();
  await db.connect();
  // Process request
};

// Good: Reuse connections
const db = new DatabaseClient();
db.connect().then(() => console.log('Connected'));

export const handler = async (event) => {
  // Use existing connection
  // Process request
};
\`\`\`

## Conclusion

Optimizing Lambda functions requires a multi-faceted approach. Start with monitoring your functions using AWS X-Ray, then apply these techniques based on your specific use case.
`,
    category: 'AWS Cloud',
    tags: ['AWS', 'Lambda', 'Serverless', 'Performance'],
    author: AUTHOR,
    publishedAt: '2024-01-15',
    readingTime: 8,
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
  },
  {
    slug: 'generative-ai-enterprise-architecture',
    title: 'Building Enterprise-Ready Generative AI Applications',
    excerpt: 'Learn how to architect production-ready GenAI applications with proper security, scalability, and governance considerations.',
    content: `
## The GenAI Revolution

Generative AI is transforming enterprise applications. But building production-ready systems requires careful architectural decisions.

## Key Architecture Patterns

### 1. Retrieval Augmented Generation (RAG)

RAG combines the power of large language models with your proprietary data:

\`\`\`python
from langchain import LangChain

# Create RAG pipeline
rag = LangChain.RAG(
  retriever=vector_store,
  llm=bedrock_llm,
  max_tokens=2000
)
\`\`\`

### 2. Guardrails and Safety

Implement robust safety measures:
- Input validation and sanitization
- Output filtering
- Rate limiting
- Audit logging

## Security Considerations

- **Data Privacy**: Ensure PII is never exposed to LLM providers
- **Access Control**: Implement RBAC for AI resources
- **Encryption**: Use TLS 1.3 for all API communications

## Conclusion

Building enterprise GenAI requires balancing innovation with governance.
`,
    category: 'Gen AI',
    tags: ['Generative AI', 'LLM', 'Architecture', 'Enterprise'],
    author: AUTHOR,
    publishedAt: '2024-01-20',
    readingTime: 12,
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
  },
  {
    slug: 'kubernetes-cost-optimization',
    title: 'Kubernetes Cost Optimization: Practical Strategies',
    excerpt: 'Discover proven strategies to reduce your Kubernetes costs by up to 60% without compromising performance.',
    content: `
## The Cost Challenge

Kubernetes can be expensive if not managed properly. Here's how to optimize:

## 1. Right-Sizing Workloads

Use tools like Kubernetes Metrics Server to identify:
- Over-provisioned pods
- Unused resources
- Idle nodes

## 2. Spot Instances

Save up to 90% on compute costs:

\`\`\`yaml
nodeSelector:
  instance-type: spot
tolerations:
  - key: "spot"
    operator: "Equal"
    value: "true"
    effect: "NoSchedule"
\`\`\`

## 3. Cluster Autoscaler

Automatically scale your cluster based on demand.
`,
    category: 'Architecture',
    tags: ['Kubernetes', 'Cost Optimization', 'Cloud'],
    author: AUTHOR,
    publishedAt: '2024-02-05',
    readingTime: 6,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop',
  },
  {
    slug: 'zero-trust-security-aws',
    title: 'Implementing Zero Trust Security in AWS',
    excerpt: 'A comprehensive guide to implementing zero trust architecture in your AWS environment.',
    content: `
## What is Zero Trust?

"Never trust, always verify" - assume breach and verify every request.

## AWS Implementation

### 1. Identity Center
- Enable IAM Identity Center
- Implement federated access
- Use temporary credentials

### 2. Network Segmentation
- Private subnets for workloads
- VPC endpoints for AWS services
- Security groups with least privilege

### 3. Monitoring
- GuardDuty for threat detection
- CloudTrail for audit logging
- CloudWatch for observability
`,
    category: 'Security',
    tags: ['Zero Trust', 'AWS', 'Security'],
    author: AUTHOR,
    publishedAt: '2024-02-12',
    readingTime: 10,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=500&fit=crop',
  },
  {
    slug: 'llm-prompt-engineering',
    title: 'LLM Prompt Engineering: Best Practices',
    excerpt: 'Master the art of crafting effective prompts for large language models.',
    content: `
## The Art of Prompting

Effective prompts are the key to getting the most from LLMs.

## Core Principles

1. **Be Specific**: Clear instructions yield better results
2. **Use Examples**: Few-shot learning improves accuracy
3. **Structure Output**: Specify the format you need

## Examples

\`\`\`typescript
// Basic prompt
const prompt = "Explain quantum computing"

// Optimized prompt
const prompt = \`You are a physics professor. 
Explain quantum computing to a beginner.
Include:
- Key concepts
- Real-world applications
- Future implications
Use simple language and analogies.
\`
\`\`\`
`,
    category: 'LLM',
    tags: ['LLM', 'Prompt Engineering', 'AI'],
    author: AUTHOR,
    publishedAt: '2024-02-18',
    readingTime: 7,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop',
  },
  {
    slug: 'event-driven-architecture',
    title: 'Event-Driven Architecture with AWS EventBridge',
    excerpt: 'Learn how to build loosely coupled systems using event-driven patterns.',
    content: `
## Why Event-Driven?

Event-driven architecture enables:
- Loose coupling
- Scalability
- Resilience

## EventBridge Basics

Events are the heartbeat of modern applications:

\`\`\`typescript
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';

const client = new EventBridgeClient({ region: 'us-east-1' });

await client.send(new PutEventsCommand({
  Entries: [{
    Source: 'myapp.order',
    DetailType: 'OrderCreated',
    Detail: JSON.stringify(order)
  }]
}));
\`\`\`
`,
    category: 'Architecture',
    tags: ['Event-Driven', 'AWS', 'EventBridge'],
    author: AUTHOR,
    publishedAt: '2024-02-25',
    readingTime: 9,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=500&fit=crop',
  },
  {
    slug: 'terraform-best-practices',
    title: 'Terraform at Scale: Enterprise Patterns',
    excerpt: 'Best practices for managing infrastructure as code in large organizations.',
    content: `
## Managing Terraform at Scale

### Module Strategy

Create reusable modules for common infrastructure:

\`\`\`hcl
module "vpc" {
  source  = "./modules/vpc"
  
  cidr_block = "10.0.0.0/16"
  environment = "production"
}
\`\`\`

### State Management
- Use remote state (S3 + DynamoDB)
- Enable state locking
- Implement state encryption
`,
    category: 'Open Source',
    tags: ['Terraform', 'IaC', 'DevOps'],
    author: AUTHOR,
    publishedAt: '2024-03-01',
    readingTime: 8,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=500&fit=crop',
  },
  {
    slug: 'mlops-foundations',
    title: 'MLOps Foundations: From Experiment to Production',
    excerpt: 'A practical guide to operationalizing machine learning models.',
    content: `
## Bridging ML and Ops

MLOps brings DevOps principles to machine learning.

### The MLOps Lifecycle

1. **Data Preparation**: ETL, validation, versioning
2. **Model Training**: Experiments, tracking, hyperparameter tuning
3. **Model Serving**: Deployment, monitoring, scaling
4. **Monitoring**: Drift detection, performance metrics

### Tools of the Trade
- MLflow for experiment tracking
- Kubeflow for orchestration
- Seldon for serving
`,
    category: 'AI & ML',
    tags: ['MLOps', 'Machine Learning', 'DevOps'],
    author: AUTHOR,
    publishedAt: '2024-03-08',
    readingTime: 11,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=500&fit=crop',
  },
  {
    slug: 'serverless-patterns',
    title: 'Serverless Design Patterns for Modern Applications',
    excerpt: 'Essential patterns for building robust serverless applications.',
    content: `
## Serverless Patterns

### 1. Queue-Based Processing

Decouple components with SQS:

\`\`\`typescript
await sqs.sendMessage({
  QueueUrl: processQueueUrl,
  MessageBody: JSON.stringify(event)
});
\`\`\`

### 2. Fan-Out Pattern

Process data in parallel using Step Functions.

### 3. Circuit Breaker

Protect against cascading failures.
`,
    category: 'AWS Cloud',
    tags: ['Serverless', 'Architecture', 'AWS'],
    author: AUTHOR,
    publishedAt: '2024-03-15',
    readingTime: 7,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=500&fit=crop',
  },
  {
    slug: 'emerging-tech-2024',
    title: 'Emerging Technologies to Watch in 2024',
    excerpt: 'A look at the technologies shaping the future of software development.',
    content: `
## Tech Trends 2024

### 1. Edge Computing
Processing data closer to the source for lower latency.

### 2. WebAssembly
High-performance runtimes in the browser and beyond.

### 3. Rust in Cloud
Rust is gaining traction for cloud-native development.

### 4. AI Agents
Autonomous AI systems that can take actions.

## What This Means for Architects

Stay curious, keep learning, and be ready to adapt.
`,
    category: 'Emerging Tech',
    tags: ['Trends', 'Future', 'Technology'],
    author: AUTHOR,
    publishedAt: '2024-03-20',
    readingTime: 5,
    featured: false,
    coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop',
  },
];

export let posts: BlogPost[] = [...initialPosts];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find(post => post.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return posts.filter(post => post.category.toLowerCase().replace(/[\s&]+/g, '-') === category);
}

export function getFeaturedPost(): BlogPost | null {
  return posts.find(post => post.featured) || null;
}

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function addPost(post: BlogPost): void {
  posts.unshift(post);
}