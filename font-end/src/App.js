import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {publicRoutes}  from "./Routes";
import { Fragment } from "react";
import LayoutMain from "./Component/Layout/LayoutMain";
import { ConfigProvider } from "antd";
import ThemProvider from "./Component/ThemProvider";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {
  return (
      <ThemProvider>
        <Router>
          <Routes>
            {publicRoutes.map((route, index) => {
              const Page = route.component;
              let Layout = LayoutMain;
    
              if (route.layout) {
                Layout = route.layout;
              } else if (route.layout === null) {
                Layout = Fragment;
              }
              return (
                <Route
                  key={index}
                  path={route.path}
                  element={
                    <Layout>
                      <Page />
                    </Layout>
                  }
                />
              );
            })}
          </Routes>
        </Router>
      </ThemProvider>
  );
}

export default App;
