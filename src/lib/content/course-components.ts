import HtmlWelcome from './html/welcome.svx';
import CssWelcome from './part-2-css/welcome.svx';
import AdvancedConceptsWelcome from './advanced-concepts/welcome.svx';
import UrlStructure from './html/sections/01-url-structure.svx';
import Comments from './html/sections/02-comments.svx';
import BasicSyntax from './html/sections/03-basic-syntax.svx';
import WebpageStructure from './html/sections/04-webpage-structure.svx';
import SemanticHtml from './html/sections/05-semantic-html.svx';
import FormattingText from './html/sections/06-formatting-text.svx';
import ListsTables from './html/sections/07-lists-tables.svx';
import Links from './html/sections/08-links.svx';
import Images from './html/sections/09-images.svx';
import FormsButtons from './html/sections/10-forms-buttons.svx';
import Embeddings from './html/sections/11-embeddings.svx';
import BasicSyntaxAndPlacement from './part-2-css/sections/01-basic-syntax-and-placement.svx';
import SelectorsAndCombinators from './part-2-css/sections/02-selectors-and-combinators.svx';
import SpecificityInheritanceCascade from './part-2-css/sections/03-specificity-inheritance-cascade.svx';
import ValuesAndUnits from './part-2-css/sections/04-values-and-units.svx';
import BoxModel from './part-2-css/sections/05-box-model.svx';
import FlowGridAndFlexbox from './advanced-concepts/sections/01-flow-grid-and-flexbox.svx';
import PseudoObjects from './advanced-concepts/sections/02-pseudo-objects.svx';
import DeveloperTools from './advanced-concepts/sections/03-developer-tools.svx';
import BrowserCompatibility from './advanced-concepts/sections/04-browser-compatibility.svx';
import AdvancedCssSelectors from './advanced-concepts/sections/05-advanced-css-selectors.svx';
import NamingClasses from './advanced-concepts/sections/06-naming-classes.svx';
import TailwindCss from './advanced-concepts/sections/07-tailwind-css.svx';
import Frameworks from './advanced-concepts/sections/08-frameworks.svx';
import ComponentLibraries from './advanced-concepts/sections/09-component-libraries.svx';
import Accessibility from './advanced-concepts/sections/10-accessibility.svx';
import StaticWebsites from './advanced-concepts/sections/11-static-websites.svx';

export const welcomeComponents = {
	html: HtmlWelcome,
	css: CssWelcome,
	'advanced-concepts': AdvancedConceptsWelcome
};

export const courseSectionComponents = {
	html: {
		'url-structure': UrlStructure,
		comments: Comments,
		'basic-syntax': BasicSyntax,
		'webpage-structure': WebpageStructure,
		'semantic-html': SemanticHtml,
		'formatting-text': FormattingText,
		'lists-tables': ListsTables,
		links: Links,
		images: Images,
		'forms-buttons': FormsButtons,
		embeddings: Embeddings
	},
	css: {
		'basic-syntax-and-placement': BasicSyntaxAndPlacement,
		'selectors-and-combinators': SelectorsAndCombinators,
		'specificity-inheritance-cascade': SpecificityInheritanceCascade,
		'values-and-units': ValuesAndUnits,
		'box-model': BoxModel
	},
	'advanced-concepts': {
		'flow-grid-and-flexbox': FlowGridAndFlexbox,
		'pseudo-objects': PseudoObjects,
		'developer-tools': DeveloperTools,
		'browser-compatibility': BrowserCompatibility,
		'advanced-css-selectors': AdvancedCssSelectors,
		'naming-classes': NamingClasses,
		'tailwind-css': TailwindCss,
		frameworks: Frameworks,
		'component-libraries': ComponentLibraries,
		accessibility: Accessibility,
		'static-websites': StaticWebsites
	}
};

export const courseComponents = {
	html: {
		welcome: HtmlWelcome,
		sections: courseSectionComponents.html
	},
	css: {
		welcome: CssWelcome,
		sections: courseSectionComponents.css
	},
	'advanced-concepts': {
		welcome: AdvancedConceptsWelcome,
		sections: courseSectionComponents['advanced-concepts']
	}
};
