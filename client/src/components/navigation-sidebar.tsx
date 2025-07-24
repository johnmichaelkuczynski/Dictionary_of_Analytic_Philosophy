import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Complete Dictionary of Analytic Philosophy navigation entries (169 total)
const getTableOfContents = () => {
  const tableOfContents = [
    { id: "algorithm", title: "Algorithm", level: 0 },
    { id: "a-posteriori", title: "A posteriori", level: 0 },
    { id: "a-priori", title: "A priori", level: 0 },
    { id: "ambiguity-vs-indexicality", title: "Ambiguity vs. indexicality", level: 0 },
    { id: "ambiguity-vs-vagueness", title: "Ambiguity vs. vagueness", level: 0 },
    { id: "analytic-truth", title: "Analytic truth", level: 0 },
    { id: "antecedent-and-consequent", title: "Antecedent and consequent", level: 0 },
    { id: "atomic-proposition", title: "Atomic proposition", level: 0 },
    { id: "axiom", title: "Axiom", level: 0 },
    { id: "axiom-second-definition", title: "Axiom (second definition)", level: 0 },
    { id: "axiom-of-extensionality", title: "Axiom of extensionality", level: 0 },
    { id: "axiomatic-system", title: "Axiomatic system", level: 0 },
    { id: "axiomatization", title: "Axiomatization", level: 0 },
    { id: "backtracking-counterfactual", title: "Backtracking counterfactual", level: 0 },
    { id: "bound-variable", title: "Bound variable", level: 0 },
    { id: "causal-inference", title: "Causal inference", level: 0 },
    { id: "causal-law", title: "Causal law", level: 0 },
    { id: "causal-series", title: "Causal series", level: 0 },
    { id: "class", title: "Class", level: 0 },
    { id: "coherence-and-incoherence", title: "Coherence and incoherence", level: 0 },
    { id: "coherently-conceivable-circumstance", title: "Coherently conceivable circumstance", level: 0 },
    { id: "compatibilism", title: "Compatibilism", level: 0 },
    { id: "compatible", title: "Compatible", level: 0 },
    { id: "complex-expressions-vs-simple-expressions", title: "Complex expressions vs. simple expressions", level: 0 },
    { id: "compositionality", title: "Compositionality", level: 0 },
    { id: "compound-sentence", title: "Compound sentence", level: 0 },
    { id: "conceptual-role-semantics", title: "Conceptual role semantics", level: 0 },
    { id: "conditional", title: "Conditional", level: 0 },
    { id: "confirm", title: "Confirm", level: 0 },
    { id: "confirmation", title: "Confirmation", level: 0 },
    { id: "conjunct", title: "Conjunct", level: 0 },
    { id: "conjunction", title: "Conjunction", level: 0 },
    { id: "connective", title: "Connective", level: 0 },
    { id: "consequentialism", title: "Consequentialism", level: 0 },
    { id: "consistent-inconsistent", title: "Consistent/inconsistent", level: 0 },
    { id: "consistent-inconsistent-axiomatic", title: "Consistent/inconsistent (axiomatic systems)", level: 0 },
    { id: "content", title: "Content", level: 0 },
    { id: "content-externalism", title: "Content-externalism", level: 0 },
    { id: "contextual-definition", title: "Contextual definition", level: 0 },
    { id: "contingent", title: "Contingent", level: 0 },
    { id: "counterfactual", title: "Counterfactual", level: 0 },
    { id: "counterfactual-analysis-of-causality", title: "Counterfactual analysis of causality", level: 0 },
    { id: "defeasible", title: "Defeasible", level: 0 },
    { id: "define-definition", title: "Define/definition", level: 0 },
    { id: "definite-description", title: "Definite description", level: 0 },
    { id: "definition-by-abstraction", title: "Definition by abstraction", level: 0 },
    { id: "demonstrative", title: "Demonstrative", level: 0 },
    { id: "denotative-vs-ostensive-vs-descriptive", title: "Denotative vs. ostensive vs. descriptive", level: 0 },
    { id: "denote", title: "Denote", level: 0 },
    { id: "deontology", title: "Deontology", level: 0 },
    { id: "descriptive-vs-revisionist-theories", title: "Descriptive vs. revisionist theories", level: 0 },
    { id: "determinism", title: "Determinism", level: 0 },
    { id: "disjunct", title: "Disjunct", level: 0 },
    { id: "disjunction", title: "Disjunction", level: 0 },
    { id: "domain", title: "Domain", level: 0 },
    { id: "empirical-knowledge", title: "Empirical knowledge", level: 0 },
    { id: "empirical-truth", title: "Empirical truth", level: 0 },
    { id: "empiricism", title: "Empiricism", level: 0 },
    { id: "entailment", title: "Entailment", level: 0 },
    { id: "epistemic-possibility", title: "Epistemic possibility", level: 0 },
    { id: "existence", title: "Existence", level: 0 },
    { id: "existential-generalization", title: "Existential generalization", level: 0 },
    { id: "existential-quantifier", title: "Existential quantifier", level: 0 },
    { id: "extension", title: "Extension", level: 0 },
    { id: "extensional-definition", title: "Extensional definition", level: 0 },
    { id: "extensional-vs-intensional", title: "Extensional vs. intensional", level: 0 },
    { id: "external-negation", title: "External negation", level: 0 },
    { id: "fact", title: "Fact", level: 0 },
    { id: "fatalism", title: "Fatalism", level: 0 },
    { id: "free-variable", title: "Free variable", level: 0 },
    { id: "function", title: "Function", level: 0 },
    { id: "functionalism", title: "Functionalism", level: 0 },
    { id: "hedonism", title: "Hedonism", level: 0 },
    { id: "higher-order-property", title: "Higher-order property", level: 0 },
    { id: "identity-of-indiscernibles", title: "Identity of Indiscernibles", level: 0 },
    { id: "incompatibilism", title: "Incompatibilism", level: 0 },
    { id: "indexical", title: "Indexical", level: 0 },
    { id: "intensional-definition", title: "Intensional definition", level: 0 },
    { id: "intension", title: "Intension", level: 0 },
    { id: "interpretation", title: "Interpretation", level: 0 },
    { id: "intrinsic-property", title: "Intrinsic property", level: 0 },
    { id: "knowledge", title: "Knowledge", level: 0 },
    { id: "logical-atomism", title: "Logical atomism", level: 0 },
    { id: "logical-form", title: "Logical form", level: 0 },
    { id: "logical-positivism", title: "Logical positivism", level: 0 },
    { id: "meaning", title: "Meaning", level: 0 },
    { id: "meaning-vs-entailment-relations", title: "Meaning vs. entailment-relations", level: 0 },
    { id: "modal-logic", title: "Modal logic", level: 0 },
    { id: "modal-property", title: "Modal property", level: 0 },
    { id: "model", title: "Model", level: 0 },
    { id: "molecular-proposition", title: "Molecular proposition", level: 0 },
    { id: "necessary", title: "Necessary", level: 0 },
    { id: "negation", title: "Negation", level: 0 },
    { id: "nominalism", title: "Nominalism", level: 0 },
    { id: "non-backtracking-counterfactual", title: "Non-backtracking counterfactual", level: 0 },
    { id: "numerically-identical", title: "Numerically identical", level: 0 },
    { id: "open-sentence", title: "Open sentence", level: 0 },
    { id: "ordered-pair", title: "Ordered pair", level: 0 },
    { id: "ostensive-definition", title: "Ostensive definition", level: 0 },
    { id: "possible", title: "Possible", level: 0 },
    { id: "possible-world", title: "Possible world", level: 0 },
    { id: "predicate", title: "Predicate", level: 0 },
    { id: "primitive-expression", title: "Primitive expression", level: 0 },
    { id: "probability", title: "Probability", level: 0 },
    { id: "property", title: "Property", level: 0 },
    { id: "propositional-attitudes", title: "Propositional attitudes", level: 0 },
    { id: "propositions", title: "Propositions", level: 0 },
    { id: "qua", title: "Qua", level: 0 },
    { id: "qualitatively-identical", title: "Qualitatively identical", level: 0 },
    { id: "quantified-generalization", title: "Quantified generalization", level: 0 },
    { id: "quantifier", title: "Quantifier", level: 0 },
    { id: "quasi-quotation-marks", title: "Quasi-quotation marks", level: 0 },
    { id: "quotation-marks", title: "Quotation marks", level: 0 },
    { id: "rationalism", title: "Rationalism", level: 0 },
    { id: "reductio-ad-absurdum", title: "Reductio ad absurdum", level: 0 },
    { id: "refer", title: "Refer", level: 0 },
    { id: "referent", title: "Referent", level: 0 },
    { id: "scope", title: "Scope", level: 0 },
    { id: "self-contradictoriness", title: "Self-contradictoriness", level: 0 },
    { id: "semantic-externalism", title: "Semantic externalism", level: 0 },
    { id: "semantic-rule", title: "Semantic rule", level: 0 },
    { id: "sense-vs-reference", title: "Sense vs. reference", level: 0 },
    { id: "sense-perception", title: "Sense-perception", level: 0 },
    { id: "sentential-force", title: "Sentential force", level: 0 },
    { id: "sets-and-classes", title: "Sets and classes", level: 0 },
    { id: "simpliciter", title: "Simpliciter", level: 0 },
    { id: "singular-term", title: "Singular term", level: 0 },
    { id: "slingshot-style-arguments", title: "Slingshot-style arguments", level: 0 },
    { id: "sorites-paradox", title: "Sorites paradox", level: 0 },
    { id: "special-compositionality", title: "Special compositionality", level: 0 },
    { id: "speech-act", title: "Speech act", level: 0 },
    { id: "supervenience", title: "Supervenience", level: 0 },
    { id: "surd", title: "Surd", level: 0 },
    { id: "synthetic-truth", title: "Synthetic truth", level: 0 },
    { id: "tautology-truism", title: "Tautology/truism", level: 0 },
    { id: "theory-of-descriptions", title: "Theory of Descriptions", level: 0 },
    { id: "truth", title: "Truth", level: 0 },
    { id: "truth-value", title: "Truth-value", level: 0 },
    { id: "universal-generalization", title: "Universal generalization", level: 0 },
    { id: "utilitarianism", title: "Utilitarianism", level: 0 },
    { id: "vagueness", title: "Vagueness", level: 0 },
    { id: "valid", title: "Valid", level: 0 },
    { id: "validate", title: "Validate", level: 0 },
    { id: "virtue-theory", title: "Virtue theory", level: 0 }
  ];
  
  return tableOfContents;
};

export default function NavigationSidebar() {
  const tableOfContents = getTableOfContents();

  const handleNavClick = (id: string, title: string) => {
    console.log(`Clicking navigation item: ${id} - ${title}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, search for elements with data-section-id attribute
    if (!element) {
      element = document.querySelector(`[data-section-id="${id}"]`) as HTMLElement;
      console.log(`Found element by data-section-id: ${!!element}`);
    }
    
    // If still not found, search in the document content by dictionary entry title
    if (!element) {
      console.log(`Searching for dictionary entry: ${title}`);
      
      const contentArea = document.querySelector('[data-document-content]');
      if (contentArea) {
        const allElements = contentArea.querySelectorAll('p, div, h1, h2, h3, h4, h5, h6');
        
        // Look for the dictionary entry by searching for the title followed by colon
        for (const el of allElements) {
          const text = el.textContent || '';
          if (text.includes(`${title}:`)) {
            element = el as HTMLElement;
            console.log(`Found dictionary entry by title search: ${title}`);
            break;
          }
        }
        
        // If still not found, try a more flexible search
        if (!element) {
          for (const el of allElements) {
            const text = el.textContent || '';
            if (text.toLowerCase().includes(title.toLowerCase())) {
              element = el as HTMLElement;
              console.log(`Found dictionary entry by flexible search: ${title}`);
              break;
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element for: ${title}`);
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      
      // Highlight the element briefly
      element.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
      setTimeout(() => {
        element!.style.backgroundColor = '';
      }, 2000);
    } else {
      console.warn(`Element not found for: ${id} - ${title}`);
    }
  };

  return (
    <div className="w-16 md:w-48 bg-card border-r border-border flex-shrink-0 h-[calc(100vh-160px)]">
      <div className="p-2 sm:p-4">
        <h3 className="font-semibold text-sm sm:text-base mb-3 text-foreground">
          Dictionary Navigation
        </h3>
        
        <ScrollArea className="h-[calc(100vh-220px)]">
          <div className="space-y-1">
            {tableOfContents.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id, item.title)}
                  className={`w-full text-left px-2 py-1 rounded text-xs hover:bg-accent hover:text-accent-foreground transition-colors duration-200 ${
                    item.level === 0 ? 'font-medium' : 'font-normal ml-2'
                  }`}
                  style={{ paddingLeft: `${item.level * 12 + 8}px` }}
                >
                  <span className="block truncate md:whitespace-normal md:break-words">
                    {item.title}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}