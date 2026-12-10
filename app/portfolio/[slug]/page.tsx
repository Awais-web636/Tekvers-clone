// The reference site serves each case study at both /projects/<slug> and /portfolio/<slug>.
import ProjectDetail, { generateStaticParams, generateMetadata } from "@/app/projects/[slug]/page";

export { generateStaticParams, generateMetadata };
export default ProjectDetail;
