import { FaDownLong } from "react-icons/fa6";

export default function Deployment() {
  return (
    <div className="ml-2 md:min-h-[70vh] min-h-[75vh]">
      <h1>Deployment</h1>
      <p className="text-center">There are 2 process to follow:</p>
      <ul className="text-purple-400 grid grid-cols-2 place-items-center list-disc list-insid">
        <div>
          <li>Git/Github</li>
          <p>Saving & uploading Code</p>
        </div>
        <div>
          <li>Deployment</li>
          <p>Turning Code into site and Publishing it.</p>
        </div>
      </ul>

      <h2>Lets understand with a example:</h2>
      <p>Building a House 🏠</p>
      <section className="flex flex-row gap-3 justify-center items-center select-none">
        <div className="text-right">
          <p>Souce Code </p>
          <p>Git </p>
          <p>GitHub </p>
          <p>Vite</p>
          <p>dist</p>
          <p>GitHub Page</p>
          <p>Dependancy </p> <p>Devdependancy </p>
        </div>
        <span className="text-8xl text-purple-300 font-serif">IS</span>
        <div>
          <p>Building Plan.</p>
          <p> History of Changes.</p>
          <p>Where you store Plans.</p>
          <p>Construction Team.</p>
          <p>finished House folder.</p>
          <p>Land Where ppl visit your House.</p>
          <p>Brick,Windows(part of house) </p>
          <p>Hammer,ladder(build house, then left behind) </p>
        </div>
      </section>

      <section className="text-center mt-5">
        <h2>React VS JavaScript</h2>
        <p>For deployment</p>
        <div className="flex flex-row gap-20 items-center justify-center">
          <div className="flex flex-col items-center">
            <h2>Js</h2>
            <div className="bg-purple-200 p-1 rounded-lg h-20">
              <p>index.html</p>
              <p>style.css</p>
              <p>script.js</p>
              <p>index.html</p>
            </div>
            <FaDownLong />
            <div className="bg-blue-200 p-1 rounded-lg ">
              <p>githubPages</p>
              <p>🎉Published</p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <h2>React</h2>
            <div className="bg-purple-200 p-1 rounded-lg h-20">
              <p>React Source files</p>
              <p>Vite built the project</p>
              <p>dist/ (finished site)</p>
            </div>
            <FaDownLong />
            <div className="bg-blue-200 p-1 rounded-lg ">
              <p>githubPages</p>
              <p>🎉Published</p>
            </div>
          </div>
        </div>
        <p className="mt-2">
          when u run npm run built: vite creates:
          dist/index,asset/index,js,css{" "}
        </p>
      </section>

      <section>
        <h2>Methods to Publish a wesite:</h2>
        <ul className="text-purple-400 grid grid-cols-3 place-items-center list-disc list-insid">
          <li>
            {" "}
            Method-1: GithubPages directly from a <strong>branch</strong>
            <ul className="text-purple-300 text-xs list-disc list-inside">
              <li>Push HTML,CSS,JS</li>
              <li>Github Pages Serves the Selected Folder</li>
              <li>For React,you need to publish built dist folder</li>
            </ul>
          </li>
          <li>
            {" "}
            Method-2: GithubPages using <strong>gh-Pages</strong>
            <ul className="text-purple-300 text-xs list-disc list-inside">
              <li>Push Source Code to main Branch</li>
              <li>Build React using Vite</li>
              <li>gh-Pages Publishes dist folder to gh-Page Branch</li>
              <li>Github Serves that Branch</li>
            </ul>
          </li>
          <li>
            {" "}
            Method-3: Github Actions
            <ul className="text-purple-300 text-xs list-disc list-inside">
              <li>Push Code to main Branch</li>
              <li>Github Automatically install dependancies</li>
              <li>It builds React project automatically</li>
              <li>Also Publishes finished website</li>
              <li>No need npm run deploy everytime</li>
            </ul>
            <p>Automated deployment</p>
          </li>
        </ul>
      </section>
      <h2 className="text-center underline underline-offset-4">
        STEPS | SETUP
      </h2>
      <section>
        <h2>Method-1: GithubPages directly from a branch:</h2>
        <ul className="list-inside list-decimal ml-3 text-pink-400 text-sm">
          <li>
            Upload HTML,CSS,JS files:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>git add .</li>
              <li>git commit -m "init"</li>
              <li>git push -u origin main</li>
              <p className="pl-5">
                -u so it save origin main next time (git push)
              </p>
            </ul>
          </li>
          <li>set pages, upload from main & root path</li>
        </ul>
      </section>

      <section className="mt-5">
        <h2>Method-2: GithubPages using gh-Pages:</h2>
        <ul className="list-decimal list-inside ml-3 text-pink-400 text-sm">
          <li>
            Init:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>git init</li>
              <li>git add .</li>
              <li>git commit -m "init"</li>
            </ul>
          </li>
          <li>
            Connect Github:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>git branch -M main (create a branch)</li>
              <li>git remote add origin URL (add our repo)</li>
              <li>
                git push -u origin main ("git push" /-u is to save ahead line
                for next time so next time "git push" )
              </li>
            </ul>
          </li>
          <li>
            Install gh-Pages:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>
                npm install gh-pages --save -dev(install tool tht can publish
                dist folder to gh-pges branch){" "}
                <p className="pl-15">
                  gh-pages: download the gh-pages in node modules
                </p>
                <p className="pl-15">
                  --save -dev:saves it under devDependancies in package.json
                </p>
              </li>
            </ul>
          </li>
          <li>
            Configure Vite:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>Plugins:[react()] , base:"/myproject/",</li>
              <p className="pl-5">
                Tells Vite site hosted inside repo Subfolder.
              </p>
            </ul>
          </li>
          <li>
            Configure React Router:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>{`<BrowserRouter basename="/Hooks">`}</li>
              <p className="pl-5">
                Tells React router your app starts at /Hooks,not domain root.
              </p>
            </ul>
          </li>
          <li>
            Configure Deployment:
            <ul className="list-disc list-inside ml-3 text-xs">
              <li>"predeploy": "npm run build",</li>
              <li>"deploy": "gh-pages -d dist",</li>
              <p className="pl-5">
                When you execute "npm run deploy" npm auto runs:
              </p>
              <p className="pl-5">{`predeploy->npm run build->vite creates dist->gh-Pages Publishes dist/ -> gh-pages Branch gets updated.`}</p>
            </ul>
          </li>
        </ul>
      </section>
      <section className="mt-3 mb-5">
        <h2>Method-3: GithubActions Automation tool in Github</h2>
        <p>
          Workflow: Set of intructions that tells github hub what to do & when
          to do.
        </p>
        <p>Trigger: When code push to main automatically:-</p>
        <ul className="list-disc list-inside ml-3 text-xs text-pink-400">
          <li>Download Project Code</li>
          <li>Install Dependancies</li>
          <li>Build React Project</li>
          <li>Publish dist folder & website Updated</li>
        </ul>
      </section>
    </div>
  );
}
