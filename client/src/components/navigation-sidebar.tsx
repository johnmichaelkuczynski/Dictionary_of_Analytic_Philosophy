import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on the complete Epistemology content (all 11 chapters)
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    {
      id: "section-1-0",
      title: "1.0 The ambiguity of the word \"know\"",
      level: 0
    },
    {
      id: "section-1-1", 
      title: "1.1 The philosophical meaning of the word \"know\"",
      level: 1
    },
    {
      id: "section-2-0",
      title: "2.0 Knowledge as justified true belief",
      level: 0
    },
    {
      id: "section-2-1",
      title: "2.1 What constitutes justification?",
      level: 1
    },
    {
      id: "section-2-2",
      title: "2.2 Can testimony constitute a source of justification?",
      level: 1
    },
    {
      id: "section-2-2-1",
      title: "2.2.1 A point concerning testimonial knowledge",
      level: 2
    },
    {
      id: "section-3-0",
      title: "3.0 Knowledge as hyper-justified true belief",
      level: 0
    },
    {
      id: "section-3-1",
      title: "3.1 Knowledge as non-accidentally justified true belief",
      level: 1
    },
    {
      id: "section-3-2",
      title: "3.2 This position refined",
      level: 1
    },
    {
      id: "section-4-0",
      title: "4.0 Conceptual (analytic) versus empirical (synthetic) knowledge",
      level: 0
    },
    {
      id: "section-4-1",
      title: "4.1 More on the analytic-synthetic distinction",
      level: 1
    },
    {
      id: "section-5-0",
      title: "5.0 Knowledge of specific facts versus knowledge of dependence-relations among facts",
      level: 0
    },
    {
      id: "section-6-0",
      title: "6.0 Knowledge of the future, the past, and the merely possible",
      level: 0
    },
    {
      id: "section-6-1",
      title: "6.1 Knowledge of the past",
      level: 1
    },
    {
      id: "section-6-2",
      title: "6.2 Counterfactual knowledge",
      level: 1
    },
    {
      id: "section-7-0",
      title: "7.0 Theoretical versus observational knowledge",
      level: 0
    },
    {
      id: "section-7-1",
      title: "7.1 Is all knowledge theoretical?",
      level: 1
    },
    {
      id: "section-7-2",
      title: "7.2 A priori versus a posteriori knowledge",
      level: 1
    },
    {
      id: "section-7-3",
      title: "7.3 A second reason to think that perceptual knowledge is theoretical",
      level: 1
    },
    {
      id: "section-7-4",
      title: "7.4 Inferential vs. theoretical knowledge",
      level: 1
    },
    {
      id: "section-7-4-1",
      title: "7.4.1 Inferential vs. theoretical knowledge (continued)",
      level: 2
    },
    {
      id: "section-7-4-2",
      title: "7.4.2 Rules vs. principles",
      level: 2
    },
    {
      id: "section-8-0",
      title: "8.0 Knowledge of ourselves and others",
      level: 0
    },
    {
      id: "section-8-1",
      title: "8.1 Self-knowledge",
      level: 1
    },
    {
      id: "section-8-2",
      title: "8.2 Some limits to self-knowledge",
      level: 1
    },
    {
      id: "section-8-2-1",
      title: "8.2.1 An important fact about consciousness",
      level: 2
    },
    {
      id: "section-8-2-2",
      title: "8.2.2 An important fact about your belief that 1 + 1 = 2",
      level: 2
    },
    {
      id: "section-8-2-3",
      title: "8.2.3 A consequence of this important fact: the existence of the unconscious",
      level: 2
    },
    {
      id: "section-9-0",
      title: "9.0 Knowledge by acquaintance versus knowledge by description",
      level: 0
    },
    {
      id: "section-9-1",
      title: "9.1 Theoretical knowledge as descriptive knowledge",
      level: 1
    },
    {
      id: "section-9-2",
      title: "9.2 Perceptual knowledge as descriptive knowledge",
      level: 1
    },
    {
      id: "section-9-3",
      title: "9.3 Procedural versus declarative knowledge",
      level: 1
    },
    {
      id: "section-10-0",
      title: "10.0 Intuitive versus discursive knowledge",
      level: 0
    },
    {
      id: "section-10-1",
      title: "10.1 How intuitive and discursive knowledge differ",
      level: 1
    },
    {
      id: "section-10-2",
      title: "10.2 How intuitive and discursive knowledge differ (continued)",
      level: 1
    },
    {
      id: "section-10-3",
      title: "10.3 The paradox of analysis",
      level: 1
    },
    {
      id: "section-11-0",
      title: "11.0 Justification vs. discovery",
      level: 0
    },
    {
      id: "section-11-1",
      title: "11.1 The connection between justification and discovery",
      level: 1
    },
    {
      id: "section-11-2",
      title: "11.2 Discovery vs. prediscovery",
      level: 1
    },
    {
      id: "section-11-3",
      title: "11.3 The roots of the problem",
      level: 1
    },
    {
      id: "section-11-3-1",
      title: "11.3.1 (1) explained",
      level: 2
    },
    {
      id: "section-11-3-2",
      title: "11.3.2 (2) explained",
      level: 2
    },
    {
      id: "section-11-3-3",
      title: "11.3.3 (3) explained",
      level: 2
    }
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
