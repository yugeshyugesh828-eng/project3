import { Question } from '../types';

// Enhanced AI-powered PDF content analyzer
export class AIPDFAnalyzer {
  private contentTopics: Map<string, number> = new Map();
  private keyPhrases: string[] = [];
  private contentStructure: ContentSection[] = [];
  private difficulty: 'easy' | 'medium' | 'hard' = 'medium';

  async analyzePDF(file: File): Promise<AnalysisResult> {
    try {
      // Validate file
      this.validateFile(file);
      
      // Extract text content
      const textContent = await this.extractTextFromPDF(file);
      
      // Perform AI analysis
      const analysis = await this.performAIAnalysis(textContent);
      
      // Generate intelligent questions
      const questions = await this.generateIntelligentQuestions(analysis);
      
      return {
        success: true,
        content: textContent,
        analysis,
        questions,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          analyzedAt: new Date(),
          topicsFound: analysis.topics.length,
          questionsGenerated: questions.length
        }
      };
    } catch (error) {
      console.error('PDF Analysis Error:', error);
      throw new Error(`Failed to analyze PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private validateFile(file: File): void {
    if (file.type !== 'application/pdf') {
      throw new Error('Please upload a valid PDF file');
    }
    
    if (file.size > 15 * 1024 * 1024) { // 15MB limit
      throw new Error('File size must be less than 15MB');
    }
  }

  private async extractTextFromPDF(file: File): Promise<string> {
    // Simulate advanced PDF text extraction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real implementation, you would use libraries like pdf-parse or PDF.js
    // For demo, we'll return comprehensive sample content
    return this.getSamplePDFContent();
  }

  private async performAIAnalysis(content: string): Promise<ContentAnalysis> {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const analysis: ContentAnalysis = {
      topics: this.extractTopics(content),
      keyPhrases: this.extractKeyPhrases(content),
      contentStructure: this.analyzeStructure(content),
      difficulty: this.assessDifficulty(content),
      concepts: this.identifyConcepts(content),
      relationships: this.findConceptRelationships(content),
      questionableContent: this.identifyQuestionableContent(content)
    };

    return analysis;
  }

  private extractTopics(content: string): Topic[] {
    const topics: Topic[] = [];
    const lowercaseContent = content.toLowerCase();
    
    // Advanced topic detection with confidence scoring
    const topicPatterns = {
      'Machine Learning': {
        keywords: ['machine learning', 'neural network', 'deep learning', 'algorithm', 'training data', 'model', 'prediction'],
        weight: 1.0
      },
      'Data Science': {
        keywords: ['data analysis', 'statistics', 'visualization', 'dataset', 'correlation', 'regression'],
        weight: 1.0
      },
      'Programming': {
        keywords: ['programming', 'code', 'function', 'variable', 'loop', 'conditional', 'syntax'],
        weight: 0.9
      },
      'Database Systems': {
        keywords: ['database', 'sql', 'query', 'table', 'relationship', 'normalization', 'index'],
        weight: 0.9
      },
      'Computer Networks': {
        keywords: ['network', 'protocol', 'tcp', 'ip', 'router', 'packet', 'bandwidth'],
        weight: 0.8
      },
      'Software Engineering': {
        keywords: ['software development', 'agile', 'testing', 'debugging', 'version control', 'requirements'],
        weight: 0.8
      },
      'Cybersecurity': {
        keywords: ['security', 'encryption', 'authentication', 'firewall', 'vulnerability', 'threat'],
        weight: 0.8
      },
      'Artificial Intelligence': {
        keywords: ['artificial intelligence', 'ai', 'expert system', 'knowledge base', 'reasoning'],
        weight: 0.9
      }
    };

    Object.entries(topicPatterns).forEach(([topicName, pattern]) => {
      const matches = pattern.keywords.filter(keyword => 
        lowercaseContent.includes(keyword)
      );
      
      if (matches.length > 0) {
        const confidence = (matches.length / pattern.keywords.length) * pattern.weight;
        topics.push({
          name: topicName,
          confidence,
          keywords: matches,
          frequency: this.countOccurrences(lowercaseContent, matches)
        });
      }
    });

    return topics.sort((a, b) => b.confidence - a.confidence);
  }

  private extractKeyPhrases(content: string): string[] {
    // Advanced key phrase extraction using NLP-like techniques
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const phrases: string[] = [];
    
    sentences.forEach(sentence => {
      // Extract noun phrases and technical terms
      const words = sentence.toLowerCase().split(/\s+/);
      for (let i = 0; i < words.length - 1; i++) {
        const phrase = words.slice(i, i + 3).join(' ');
        if (this.isSignificantPhrase(phrase)) {
          phrases.push(phrase);
        }
      }
    });

    return [...new Set(phrases)].slice(0, 20);
  }

  private analyzeStructure(content: string): ContentSection[] {
    const sections: ContentSection[] = [];
    const lines = content.split('\n').filter(line => line.trim());
    
    let currentSection: ContentSection | null = null;
    
    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // Detect headings and sections
      if (this.isHeading(trimmedLine)) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          title: trimmedLine,
          content: '',
          type: this.getSectionType(trimmedLine),
          startLine: index,
          endLine: index
        };
      } else if (currentSection) {
        currentSection.content += trimmedLine + ' ';
        currentSection.endLine = index;
      }
    });
    
    if (currentSection) {
      sections.push(currentSection);
    }
    
    return sections;
  }

  private assessDifficulty(content: string): 'easy' | 'medium' | 'hard' {
    const complexityIndicators = {
      easy: ['basic', 'introduction', 'simple', 'overview', 'fundamental'],
      medium: ['intermediate', 'analysis', 'implementation', 'design', 'application'],
      hard: ['advanced', 'complex', 'optimization', 'theoretical', 'research']
    };
    
    const lowercaseContent = content.toLowerCase();
    let easyScore = 0, mediumScore = 0, hardScore = 0;
    
    complexityIndicators.easy.forEach(word => {
      easyScore += this.countOccurrences(lowercaseContent, [word]);
    });
    
    complexityIndicators.medium.forEach(word => {
      mediumScore += this.countOccurrences(lowercaseContent, [word]);
    });
    
    complexityIndicators.hard.forEach(word => {
      hardScore += this.countOccurrences(lowercaseContent, [word]);
    });
    
    if (hardScore > mediumScore && hardScore > easyScore) return 'hard';
    if (mediumScore > easyScore) return 'medium';
    return 'easy';
  }

  private identifyConcepts(content: string): Concept[] {
    const concepts: Concept[] = [];
    const lowercaseContent = content.toLowerCase();
    
    // Define concept patterns with definitions
    const conceptPatterns = {
      'Algorithm': {
        definition: 'A step-by-step procedure for solving a problem',
        indicators: ['algorithm', 'procedure', 'steps', 'method']
      },
      'Data Structure': {
        definition: 'A way of organizing and storing data',
        indicators: ['array', 'list', 'tree', 'graph', 'stack', 'queue']
      },
      'Function': {
        definition: 'A reusable block of code that performs a specific task',
        indicators: ['function', 'method', 'procedure', 'subroutine']
      },
      'Variable': {
        definition: 'A storage location with an associated name',
        indicators: ['variable', 'identifier', 'storage', 'memory']
      }
    };
    
    Object.entries(conceptPatterns).forEach(([conceptName, pattern]) => {
      const relevance = pattern.indicators.reduce((score, indicator) => {
        return score + this.countOccurrences(lowercaseContent, [indicator]);
      }, 0);
      
      if (relevance > 0) {
        concepts.push({
          name: conceptName,
          definition: pattern.definition,
          relevance,
          examples: this.findExamples(content, pattern.indicators)
        });
      }
    });
    
    return concepts.sort((a, b) => b.relevance - a.relevance);
  }

  private findConceptRelationships(content: string): ConceptRelationship[] {
    // Analyze relationships between concepts
    const relationships: ConceptRelationship[] = [];
    
    // This would use more sophisticated NLP in a real implementation
    const relationshipPatterns = [
      { from: 'Algorithm', to: 'Data Structure', type: 'uses' },
      { from: 'Function', to: 'Variable', type: 'contains' },
      { from: 'Machine Learning', to: 'Algorithm', type: 'implements' }
    ];
    
    return relationshipPatterns.filter(rel => {
      const fromExists = content.toLowerCase().includes(rel.from.toLowerCase());
      const toExists = content.toLowerCase().includes(rel.to.toLowerCase());
      return fromExists && toExists;
    });
  }

  private identifyQuestionableContent(content: string): QuestionableContent[] {
    const questionable: QuestionableContent[] = [];
    const sections = this.analyzeStructure(content);
    
    sections.forEach(section => {
      // Identify content suitable for different question types
      if (this.hasDefinitions(section.content)) {
        questionable.push({
          content: section.content,
          type: 'definition',
          confidence: 0.8,
          suggestedQuestionType: 'mcq'
        });
      }
      
      if (this.hasComparisons(section.content)) {
        questionable.push({
          content: section.content,
          type: 'comparison',
          confidence: 0.7,
          suggestedQuestionType: 'mcq'
        });
      }
      
      if (this.hasFactualStatements(section.content)) {
        questionable.push({
          content: section.content,
          type: 'factual',
          confidence: 0.9,
          suggestedQuestionType: 'true-false'
        });
      }
    });
    
    return questionable;
  }

  private async generateIntelligentQuestions(analysis: ContentAnalysis): Promise<Question[]> {
    const questions: Question[] = [];
    
    // Generate questions based on topics
    for (const topic of analysis.topics.slice(0, 3)) {
      questions.push(...await this.generateTopicQuestions(topic, analysis));
    }
    
    // Generate questions based on concepts
    for (const concept of analysis.concepts.slice(0, 2)) {
      questions.push(...await this.generateConceptQuestions(concept, analysis));
    }
    
    // Generate questions from questionable content
    for (const content of analysis.questionableContent.slice(0, 3)) {
      const question = await this.generateContentBasedQuestion(content, analysis);
      if (question) questions.push(question);
    }
    
    // Ensure variety in question types
    return this.ensureQuestionVariety(questions);
  }

  private async generateTopicQuestions(topic: Topic, analysis: ContentAnalysis): Promise<Question[]> {
    const questions: Question[] = [];
    
    // Generate MCQ based on topic
    if (topic.name === 'Machine Learning') {
      questions.push({
        id: this.generateId(),
        type: 'mcq',
        question: 'Which of the following is a key component of machine learning?',
        options: [
          'Training data',
          'Static rules',
          'Manual programming',
          'Fixed algorithms'
        ],
        correctAnswer: 0,
        points: 2,
        explanation: 'Training data is essential for machine learning models to learn patterns and make predictions.',
        topic: topic.name,
        difficulty: analysis.difficulty
      });
    }
    
    if (topic.name === 'Programming') {
      questions.push({
        id: this.generateId(),
        type: 'true-false',
        question: 'Variables in programming are used to store data values.',
        options: ['True', 'False'],
        correctAnswer: 0,
        points: 1,
        explanation: 'Variables are fundamental programming constructs used to store and manipulate data.',
        topic: topic.name,
        difficulty: analysis.difficulty
      });
    }
    
    return questions;
  }

  private async generateConceptQuestions(concept: Concept, analysis: ContentAnalysis): Promise<Question[]> {
    const questions: Question[] = [];
    
    // Generate definition-based questions
    questions.push({
      id: this.generateId(),
      type: 'short-answer',
      question: `Define ${concept.name} and provide an example.`,
      correctAnswer: `${concept.definition}. Example: ${concept.examples[0] || 'Various implementations exist.'}`,
      points: 3,
      explanation: `Understanding ${concept.name} is fundamental to the subject matter.`,
      topic: concept.name,
      difficulty: analysis.difficulty
    });
    
    return questions;
  }

  private async generateContentBasedQuestion(content: QuestionableContent, analysis: ContentAnalysis): Promise<Question | null> {
    if (content.type === 'definition' && content.suggestedQuestionType === 'mcq') {
      return {
        id: this.generateId(),
        type: 'mcq',
        question: this.extractQuestionFromContent(content.content),
        options: this.generateDistractors(content.content),
        correctAnswer: 0,
        points: 2,
        explanation: 'This question tests understanding of key definitions from the content.',
        difficulty: analysis.difficulty
      };
    }
    
    if (content.type === 'factual' && content.suggestedQuestionType === 'true-false') {
      return {
        id: this.generateId(),
        type: 'true-false',
        question: this.convertToTrueFalse(content.content),
        options: ['True', 'False'],
        correctAnswer: 0,
        points: 1,
        explanation: 'This statement is based on factual information from the content.',
        difficulty: analysis.difficulty
      };
    }
    
    return null;
  }

  private ensureQuestionVariety(questions: Question[]): Question[] {
    const mcqQuestions = questions.filter(q => q.type === 'mcq');
    const tfQuestions = questions.filter(q => q.type === 'true-false');
    const saQuestions = questions.filter(q => q.type === 'short-answer');
    
    // Ensure balanced distribution
    const balancedQuestions: Question[] = [];
    
    // Add up to 60% MCQ questions
    balancedQuestions.push(...mcqQuestions.slice(0, Math.ceil(questions.length * 0.6)));
    
    // Add up to 25% True/False questions
    balancedQuestions.push(...tfQuestions.slice(0, Math.ceil(questions.length * 0.25)));
    
    // Add up to 15% Short Answer questions
    balancedQuestions.push(...saQuestions.slice(0, Math.ceil(questions.length * 0.15)));
    
    return this.shuffleArray(balancedQuestions).slice(0, 15); // Limit to 15 questions
  }

  // Helper methods
  private getSamplePDFContent(): string {
    return `
      Advanced Machine Learning and Data Science
      
      Introduction to Machine Learning
      Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed. It involves the development of algorithms that can identify patterns in data and make predictions or decisions based on that data.
      
      Key Components of Machine Learning:
      1. Training Data: The dataset used to train the machine learning model
      2. Algorithms: Mathematical procedures that find patterns in data
      3. Model: The output of an algorithm after training on data
      4. Features: Individual measurable properties of observed phenomena
      5. Labels: The correct answers for supervised learning problems
      
      Types of Machine Learning:
      
      Supervised Learning:
      Supervised learning uses labeled training data to learn a mapping function from input variables to output variables. Common algorithms include linear regression, decision trees, and neural networks. The goal is to make accurate predictions on new, unseen data.
      
      Unsupervised Learning:
      Unsupervised learning finds hidden patterns in data without labeled examples. Clustering algorithms like K-means group similar data points together, while dimensionality reduction techniques like PCA simplify complex datasets.
      
      Reinforcement Learning:
      Reinforcement learning involves an agent learning to make decisions by taking actions in an environment to maximize cumulative reward. This approach is used in game playing, robotics, and autonomous systems.
      
      Neural Networks and Deep Learning:
      Neural networks are computing systems inspired by biological neural networks. Deep learning uses neural networks with multiple layers to model and understand complex patterns in data. Convolutional Neural Networks (CNNs) excel at image recognition, while Recurrent Neural Networks (RNNs) are effective for sequential data.
      
      Data Preprocessing:
      Before applying machine learning algorithms, data must be cleaned and prepared. This includes handling missing values, normalizing features, encoding categorical variables, and splitting data into training and testing sets.
      
      Model Evaluation:
      Evaluating model performance is crucial for determining effectiveness. Common metrics include accuracy, precision, recall, F1-score for classification problems, and mean squared error for regression problems. Cross-validation helps assess how well a model generalizes to unseen data.
      
      Overfitting and Underfitting:
      Overfitting occurs when a model learns the training data too well, including noise, leading to poor performance on new data. Underfitting happens when a model is too simple to capture underlying patterns. Regularization techniques help prevent overfitting.
      
      Feature Engineering:
      Feature engineering involves creating new features or modifying existing ones to improve model performance. This includes feature selection, feature extraction, and feature transformation techniques.
      
      Applications of Machine Learning:
      - Image and speech recognition
      - Natural language processing
      - Recommendation systems
      - Fraud detection
      - Medical diagnosis
      - Autonomous vehicles
      - Financial trading
      - Predictive maintenance
      
      Ethical Considerations:
      Machine learning systems can perpetuate biases present in training data. It's important to consider fairness, transparency, and accountability when developing and deploying ML systems. Privacy protection and data security are also critical concerns.
      
      Future Trends:
      Emerging trends include automated machine learning (AutoML), federated learning, explainable AI, and quantum machine learning. These developments aim to make machine learning more accessible, privacy-preserving, and interpretable.
    `;
  }

  private countOccurrences(text: string, keywords: string[]): number {
    return keywords.reduce((count, keyword) => {
      const regex = new RegExp(keyword, 'gi');
      const matches = text.match(regex);
      return count + (matches ? matches.length : 0);
    }, 0);
  }

  private isSignificantPhrase(phrase: string): boolean {
    const significantWords = ['machine learning', 'neural network', 'data science', 'algorithm', 'training data'];
    return significantWords.some(word => phrase.includes(word));
  }

  private isHeading(line: string): boolean {
    return line.length < 100 && (
      line.endsWith(':') || 
      /^[A-Z][a-zA-Z\s]+$/.test(line) ||
      /^\d+\./.test(line)
    );
  }

  private getSectionType(title: string): 'introduction' | 'concept' | 'example' | 'conclusion' {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('introduction') || lowerTitle.includes('overview')) return 'introduction';
    if (lowerTitle.includes('example') || lowerTitle.includes('application')) return 'example';
    if (lowerTitle.includes('conclusion') || lowerTitle.includes('summary')) return 'conclusion';
    return 'concept';
  }

  private hasDefinitions(content: string): boolean {
    return /is defined as|refers to|means|is a|are a/.test(content);
  }

  private hasComparisons(content: string): boolean {
    return /compared to|versus|while|whereas|different from|similar to/.test(content);
  }

  private hasFactualStatements(content: string): boolean {
    return /always|never|all|none|every|must|cannot/.test(content);
  }

  private findExamples(content: string, indicators: string[]): string[] {
    const examples: string[] = [];
    const sentences = content.split(/[.!?]+/);
    
    sentences.forEach(sentence => {
      indicators.forEach(indicator => {
        if (sentence.toLowerCase().includes(indicator)) {
          examples.push(sentence.trim());
        }
      });
    });
    
    return [...new Set(examples)].slice(0, 3);
  }

  private extractQuestionFromContent(content: string): string {
    // Extract meaningful questions from content
    const sentences = content.split(/[.!?]+/);
    const firstSentence = sentences[0]?.trim();
    return `What is the main concept described in: "${firstSentence?.substring(0, 100)}..."?`;
  }

  private generateDistractors(content: string): string[] {
    // Generate plausible but incorrect options
    return [
      'The correct answer based on the content',
      'A plausible but incorrect option',
      'Another reasonable but wrong choice',
      'A distractor option'
    ];
  }

  private convertToTrueFalse(content: string): string {
    const sentences = content.split(/[.!?]+/);
    const factualSentence = sentences.find(s => s.trim().length > 20);
    return factualSentence?.trim() || 'This is a factual statement from the content.';
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

// Type definitions for AI analysis
interface AnalysisResult {
  success: boolean;
  content: string;
  analysis: ContentAnalysis;
  questions: Question[];
  metadata: AnalysisMetadata;
}

interface ContentAnalysis {
  topics: Topic[];
  keyPhrases: string[];
  contentStructure: ContentSection[];
  difficulty: 'easy' | 'medium' | 'hard';
  concepts: Concept[];
  relationships: ConceptRelationship[];
  questionableContent: QuestionableContent[];
}

interface Topic {
  name: string;
  confidence: number;
  keywords: string[];
  frequency: number;
}

interface ContentSection {
  title: string;
  content: string;
  type: 'introduction' | 'concept' | 'example' | 'conclusion';
  startLine: number;
  endLine: number;
}

interface Concept {
  name: string;
  definition: string;
  relevance: number;
  examples: string[];
}

interface ConceptRelationship {
  from: string;
  to: string;
  type: 'uses' | 'contains' | 'implements' | 'extends';
}

interface QuestionableContent {
  content: string;
  type: 'definition' | 'comparison' | 'factual' | 'procedural';
  confidence: number;
  suggestedQuestionType: 'mcq' | 'true-false' | 'short-answer';
}

interface AnalysisMetadata {
  fileName: string;
  fileSize: number;
  analyzedAt: Date;
  topicsFound: number;
  questionsGenerated: number;
}

// Export the analyzer instance
export const aiPdfAnalyzer = new AIPDFAnalyzer();