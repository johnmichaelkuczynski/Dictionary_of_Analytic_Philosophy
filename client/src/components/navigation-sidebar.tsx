import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on the Dictionary of Analytic Philosophy entries
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    // Major philosophical terms in alphabetical order
    { id: "analytic-truth", title: "Analytic truth", level: 0 },
    { id: "antecedent-consequent", title: "Antecedent and consequent", level: 0 },
    { id: "a-posteriori", title: "A posteriori", level: 0 },
    { id: "a-priori", title: "A priori", level: 0 },
    { id: "atomic-proposition", title: "Atomic proposition", level: 0 },
    { id: "axiom", title: "Axiom", level: 0 },
    { id: "axiom-comprehension", title: "Axiom of comprehension", level: 1 },
    { id: "axiom-extensionality", title: "Axiom of extensionality", level: 1 },
    { id: "axiomatic-system", title: "Axiomatic system", level: 0 },
    { id: "axiomatization", title: "Axiomatization", level: 0 },
    { id: "backtracking-counterfactual", title: "Backtracking counterfactual", level: 0 },
    { id: "bound-variable", title: "Bound variable", level: 0 },
    { id: "causal-inference", title: "Causal inference", level: 0 },
    { id: "causal-law", title: "Causal law", level: 0 },
    { id: "causal-series", title: "Causal series", level: 0 },
    { id: "class", title: "Class", level: 0 },
    { id: "coherence-incoherence", title: "Coherence and incoherence", level: 0 },
    { id: "compatibilism", title: "Compatibilism", level: 0 },
    { id: "compatible", title: "Compatible", level: 0 },
    { id: "compositionality", title: "Compositionality", level: 0 },
    { id: "compound-sentence", title: "Compound sentence", level: 0 },
    { id: "conceptual-role-semantics", title: "Conceptual role semantics (CRS)", level: 0 },
    { id: "conditional", title: "Conditional", level: 0 },
    { id: "confirm", title: "Confirm", level: 0 },
    { id: "confirmation", title: "Confirmation", level: 0 },
    { id: "conjunct", title: "Conjunct", level: 0 },
    { id: "conjunction", title: "Conjunction", level: 0 },
    { id: "connective", title: "Connective", level: 0 },
    { id: "consequentialism", title: "Consequentialism", level: 0 },
    { id: "consistent-inconsistent", title: "Consistent/inconsistent", level: 0 },
    { id: "content", title: "Content", level: 0 },
    { id: "content-externalism", title: "Content-externalism", level: 0 },
    { id: "contextual-definition", title: "Contextual definition", level: 0 },
    { id: "contingent", title: "Contingent", level: 0 },
    { id: "counterfactual", title: "Counterfactual", level: 0 },
    { id: "counterfactual-analysis", title: "Counterfactual analysis of causality", level: 1 },
    { id: "defeasible", title: "Defeasible", level: 0 },
    { id: "definite-description", title: "Definite description", level: 0 },
    { id: "definition-abstraction", title: "Definition by abstraction", level: 0 },
    { id: "demonstrative", title: "Demonstrative", level: 0 },
    { id: "denote", title: "Denote", level: 0 },
    { id: "deontology", title: "Deontology", level: 0 },
    { id: "descriptive-proposition", title: "Descriptive proposition", level: 0 },
    { id: "determinism", title: "Determinism", level: 0 },
    { id: "disjunct", title: "Disjunct", level: 0 },
    { id: "disjunction", title: "Disjunction", level: 0 },
    { id: "empirical-knowledge", title: "Empirical knowledge, analytic knowledge, synthetic, a priori, a posteriori", level: 0 },
    { id: "empirical-truth", title: "Empirical truth", level: 0 },
    { id: "empiricism", title: "Empiricism", level: 0 },
    { id: "encode", title: "Encode", level: 0 },
    { id: "entailment", title: "Entailment/entails", level: 0 },
    { id: "epistemically-possible", title: "Epistemically possible", level: 0 },
    { id: "epistemic-operator", title: "Epistemic operator", level: 0 },
    { id: "equivalence", title: "Equivalence", level: 0 },
    { id: "equivalent", title: "Equivalent", level: 0 },
    { id: "existential-generalization", title: "Existential generalization", level: 0 },
    { id: "formal-entailment", title: "Formal entailment", level: 0 },
    { id: "formalization", title: "Formalization", level: 0 },
    { id: "formal-truth", title: "Formal truth", level: 0 },
    { id: "function", title: "Function", level: 0 },
    { id: "functionalism", title: "Functionalism", level: 0 },
    { id: "hedonism", title: "Hedonism", level: 0 },
    { id: "higher-order-property", title: "Higher-order property", level: 0 },
    { id: "identity-indiscernibles", title: "Identity of Indiscernibles", level: 0 }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, search for elements with data-section-id attribute
    if (!element) {
      element = document.querySelector(`[data-section-id="${id}"]`) as HTMLElement;
      console.log(`Found element by data-section-id: ${!!element}`);
    }
    
    // If still not found, search in the document content area using the section's first few words
    if (!element) {
      const section = paperContent.sections.find(s => s.id === id);
      if (section) {
        // Get the first line or two of the section content as search text
        const firstLine = section.content.split('\n')[0].substring(0, 50);
        console.log(`Searching for section content: ${firstLine}`);
        
        const contentArea = document.querySelector('[data-document-content]');
        if (contentArea) {
          const allElements = contentArea.querySelectorAll('h1, h2, h3, h4, h5, h6, p, div');
          for (let i = 0; i < allElements.length; i++) {
            const el = allElements[i];
            const textContent = el.textContent || '';
            
            // Look for elements containing the section content
            if (textContent.includes(firstLine) && textContent.length > 50) {
              element = el as HTMLElement;
              console.log(`Found element by content search: ${el.tagName}`);
              break;
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
