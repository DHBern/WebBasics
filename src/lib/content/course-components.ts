import HtmlWelcome from './html/welcome.svx';
import CssWelcome from './part-2-css/welcome.svx';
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
import BoxModel from './part-2-css/sections/03-box-model.svx';
import SpecificityInheritanceCascade from './part-2-css/sections/04-specificity-inheritance-cascade.svx';
import ValuesAndUnits from './part-2-css/sections/05-values-and-units.svx';
import CssImages from './part-2-css/sections/06-images.svx';
import Text from './part-2-css/sections/07-text.svx';
import Classnames from './part-2-css/sections/08-classnames.svx';
import AdvancedFlow from './part-2-css/sections/09-advanced-flow.svx';
import AdvancedGridAndFlexbox from './part-2-css/sections/10-advanced-grid-and-flexbox.svx';
import AdvancedPseudoObjects from './part-2-css/sections/11-advanced-pseudo-objects.svx';

export const welcomeComponents = {
	html: HtmlWelcome,
	css: CssWelcome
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
		'box-model': BoxModel,
		'specificity-inheritance-cascade': SpecificityInheritanceCascade,
		'values-and-units': ValuesAndUnits,
		images: CssImages,
		text: Text,
		classnames: Classnames,
		'advanced-flow': AdvancedFlow,
		'advanced-grid-and-flexbox': AdvancedGridAndFlexbox,
		'advanced-pseudo-objects': AdvancedPseudoObjects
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
	}
};
